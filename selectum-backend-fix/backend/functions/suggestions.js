const { ddbDocClient, GetCommand, ScanCommand } = require('./dynamodb');
const { success, notFound, internalError } = require('./utils');

const QUESTIONS_TABLE = process.env.QUESTIONS_TABLE;
const JOB_PROFILES_TABLE = process.env.JOB_PROFILES_TABLE;

/**
 * Calculate relevance score for a question based on job profile
 * @param {Object} question - The question object
 * @param {Object} jobProfile - The job profile object
 * @returns {number} - Relevance score (0-100)
 */
function calculateRelevanceScore(question, jobProfile) {
  let score = 0;
  
  // Exact seniority match gives high score
  if (question.seniorityLevel === jobProfile.seniorityLevel) {
    score += 40;
  } else {
    // Partial seniority match (adjacent levels)
    const seniorityLevels = ['Junior', 'Mid', 'Senior', 'Lead', 'Principal'];
    const questionIndex = seniorityLevels.indexOf(question.seniorityLevel);
    const profileIndex = seniorityLevels.indexOf(jobProfile.seniorityLevel);
    
    if (questionIndex !== -1 && profileIndex !== -1) {
      const difference = Math.abs(questionIndex - profileIndex);
      if (difference === 1) {
        score += 20; // Adjacent level
      } else if (difference === 2) {
        score += 10; // Two levels apart
      }
    }
  }
  
  // Calculate competency overlap
  const questionCompetencies = new Set(question.competencies.map(c => c.toLowerCase()));
  const profileCompetencies = new Set(jobProfile.requiredCompetencies.map(c => c.toLowerCase()));
  
  // Count matching competencies
  let matchingCompetencies = 0;
  profileCompetencies.forEach(comp => {
    if (questionCompetencies.has(comp)) {
      matchingCompetencies++;
    }
  });
  
  // Calculate competency score (up to 60 points)
  if (profileCompetencies.size > 0) {
    const competencyMatchRatio = matchingCompetencies / profileCompetencies.size;
    score += Math.round(competencyMatchRatio * 60);
  }
  
  return Math.min(score, 100); // Cap at 100
}

/**
 * Get question suggestions for a job profile
 */
exports.getSuggestions = async (event) => {
  try {
    const { jobProfileId } = event.pathParameters;

    // Get the job profile
    const profileParams = {
      TableName: JOB_PROFILES_TABLE,
      Key: { id: jobProfileId }
    };

    const profileResult = await ddbDocClient.send(new GetCommand(profileParams));

    if (!profileResult.Item) {
      return notFound('Job profile not found');
    }

    const jobProfile = profileResult.Item;

    // Get all questions
    const questionsParams = {
      TableName: QUESTIONS_TABLE
    };

    const questionsResult = await ddbDocClient.send(new ScanCommand(questionsParams));
    const allQuestions = questionsResult.Items || [];

    // Calculate relevance scores and filter
    const scoredQuestions = allQuestions.map(question => {
      const relevanceScore = calculateRelevanceScore(question, jobProfile);
      
      // Calculate matching competencies for display
      const questionCompetencies = new Set(question.competencies.map(c => c.toLowerCase()));
      const profileCompetencies = new Set(jobProfile.requiredCompetencies.map(c => c.toLowerCase()));
      
      const matchingCompetencies = question.competencies.filter(comp => 
        profileCompetencies.has(comp.toLowerCase())
      );
      
      return {
        ...question,
        relevanceScore,
        matchingCompetencies,
        matchReason: {
          seniorityMatch: question.seniorityLevel === jobProfile.seniorityLevel,
          competencyMatchCount: matchingCompetencies.length,
          totalCompetenciesRequired: jobProfile.requiredCompetencies.length
        }
      };
    });

    // Sort by relevance score (highest first) and filter out very low scores
    const suggestions = scoredQuestions
      .filter(q => q.relevanceScore > 0)
      .sort((a, b) => b.relevanceScore - a.relevanceScore);

    return success({
      jobProfile: {
        id: jobProfile.id,
        title: jobProfile.title,
        seniorityLevel: jobProfile.seniorityLevel,
        requiredCompetencies: jobProfile.requiredCompetencies
      },
      suggestions,
      totalSuggestions: suggestions.length,
      highRelevanceSuggestions: suggestions.filter(s => s.relevanceScore >= 70).length,
      mediumRelevanceSuggestions: suggestions.filter(s => s.relevanceScore >= 40 && s.relevanceScore < 70).length,
      lowRelevanceSuggestions: suggestions.filter(s => s.relevanceScore < 40).length
    });
  } catch (err) {
    console.error('Error getting suggestions:', err);
    return internalError('Failed to get suggestions');
  }
};
