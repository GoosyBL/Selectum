const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand, ScanCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

/**
 * Calculate relevance score for a question based on job profile
 * @param {Object} question - The question object
 * @param {Object} profile - The job profile object
 * @returns {number} - Relevance score (0-100)
 */
function calculateRelevanceScore(question, profile) {
  let score = 0;
  
  // 1. Competency match (up to 60 points)
  const profileCompetencies = profile.requiredCompetencies || [];
  const questionCompetencies = question.competencies || [];
  
  if (profileCompetencies.length > 0 && questionCompetencies.length > 0) {
    const matchingCompetencies = questionCompetencies.filter(comp => 
      profileCompetencies.includes(comp)
    );
    
    const competencyMatchRatio = matchingCompetencies.length / profileCompetencies.length;
    score += competencyMatchRatio * 60;
  }
  
  // 2. Seniority level match (up to 40 points)
  const seniorityLevels = ['Junior', 'Mid', 'Senior', 'Lead', 'Principal'];
  const profileLevelIndex = seniorityLevels.indexOf(profile.seniorityLevel);
  const questionLevelIndex = seniorityLevels.indexOf(question.seniorityLevel);
  
  if (profileLevelIndex !== -1 && questionLevelIndex !== -1) {
    // Exact match gets full points
    if (profileLevelIndex === questionLevelIndex) {
      score += 40;
    } 
    // Adjacent levels get partial points
    else if (Math.abs(profileLevelIndex - questionLevelIndex) === 1) {
      score += 20;
    }
    // Two levels away gets minimal points
    else if (Math.abs(profileLevelIndex - questionLevelIndex) === 2) {
      score += 10;
    }
  }
  
  return Math.round(score);
}

exports.handler = async (event) => {
  try {
    const profileId = event.pathParameters.profileId;
    
    // Get job profile
    const profileCommand = new GetCommand({
      TableName: process.env.JOB_PROFILES_TABLE,
      Key: { profileId }
    });
    
    const profileResponse = await docClient.send(profileCommand);
    
    if (!profileResponse.Item) {
      return {
        statusCode: 404,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({ error: 'Job profile not found' })
      };
    }
    
    const profile = profileResponse.Item;
    
    // Get all questions
    const questionsCommand = new ScanCommand({
      TableName: process.env.QUESTIONS_TABLE
    });
    
    const questionsResponse = await docClient.send(questionsCommand);
    const allQuestions = questionsResponse.Items || [];
    
    // Calculate relevance scores and filter
    const scoredQuestions = allQuestions
      .map(question => ({
        ...question,
        relevanceScore: calculateRelevanceScore(question, profile)
      }))
      .filter(question => question.relevanceScore > 0) // Only return questions with some relevance
      .sort((a, b) => b.relevanceScore - a.relevanceScore); // Sort by score descending
    
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        profile: {
          profileId: profile.profileId,
          title: profile.title,
          seniorityLevel: profile.seniorityLevel,
          requiredCompetencies: profile.requiredCompetencies
        },
        suggestedQuestions: scoredQuestions,
        totalQuestions: scoredQuestions.length
      })
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({ error: 'Failed to get suggested questions', details: error.message })
    };
  }
};
