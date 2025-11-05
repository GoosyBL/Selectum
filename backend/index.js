const AWS = require('aws-sdk');
const dynamodb = new AWS.DynamoDB.DocumentClient();

// Table names - will be set via environment variables
const QUESTIONS_TABLE = process.env.QUESTIONS_TABLE;
const COMPETENCIES_TABLE = process.env.COMPETENCIES_TABLE;
const JOB_PROFILES_TABLE = process.env.JOB_PROFILES_TABLE;

// CORS headers
const headers = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS'
};

exports.handler = async (event) => {
  console.log('Event:', JSON.stringify(event, null, 2));

  // Handle OPTIONS request for CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers,
      body: ''
    };
  }

  try {
    const path = event.path;
    const method = event.httpMethod;
    
    // Route requests
    if (path.startsWith('/questions')) {
      return await handleQuestions(method, event);
    } else if (path.startsWith('/competencies')) {
      return await handleCompetencies(method, event);
    } else if (path.startsWith('/job-profiles')) {
      return await handleJobProfiles(method, event);
    } else if (path === '/suggest-questions') {
      return await handleSuggestQuestions(event);
    }
    
    return response(404, { error: 'Not found' });
  } catch (error) {
    console.error('Error:', error);
    return response(500, { error: error.message });
  }
};

// Question handlers
async function handleQuestions(method, event) {
  const body = event.body ? JSON.parse(event.body) : null;
  const questionId = event.pathParameters?.id;

  switch (method) {
    case 'GET':
      if (questionId) {
        return await getQuestion(questionId);
      }
      return await listQuestions();
    
    case 'POST':
      return await createQuestion(body);
    
    case 'PUT':
      return await updateQuestion(questionId, body);
    
    case 'DELETE':
      return await deleteQuestion(questionId);
    
    default:
      return response(405, { error: 'Method not allowed' });
  }
}

async function listQuestions() {
  const result = await dynamodb.scan({
    TableName: QUESTIONS_TABLE
  }).promise();
  
  return response(200, result.Items);
}

async function getQuestion(id) {
  const result = await dynamodb.get({
    TableName: QUESTIONS_TABLE,
    Key: { id }
  }).promise();
  
  if (!result.Item) {
    return response(404, { error: 'Question not found' });
  }
  
  return response(200, result.Item);
}

async function createQuestion(data) {
  const id = generateId();
  const timestamp = new Date().toISOString();
  
  const item = {
    id,
    text: data.text,
    competencies: data.competencies || [],
    seniorityLevel: data.seniorityLevel,
    notes: data.notes || '',
    createdAt: timestamp,
    updatedAt: timestamp
  };
  
  await dynamodb.put({
    TableName: QUESTIONS_TABLE,
    Item: item
  }).promise();
  
  return response(201, item);
}

async function updateQuestion(id, data) {
  const timestamp = new Date().toISOString();
  
  const result = await dynamodb.update({
    TableName: QUESTIONS_TABLE,
    Key: { id },
    UpdateExpression: 'SET #text = :text, competencies = :competencies, seniorityLevel = :seniorityLevel, notes = :notes, updatedAt = :updatedAt',
    ExpressionAttributeNames: {
      '#text': 'text'
    },
    ExpressionAttributeValues: {
      ':text': data.text,
      ':competencies': data.competencies || [],
      ':seniorityLevel': data.seniorityLevel,
      ':notes': data.notes || '',
      ':updatedAt': timestamp
    },
    ReturnValues: 'ALL_NEW'
  }).promise();
  
  return response(200, result.Attributes);
}

async function deleteQuestion(id) {
  await dynamodb.delete({
    TableName: QUESTIONS_TABLE,
    Key: { id }
  }).promise();
  
  return response(200, { message: 'Question deleted successfully' });
}

// Competency handlers
async function handleCompetencies(method, event) {
  const body = event.body ? JSON.parse(event.body) : null;
  const competencyId = event.pathParameters?.id;

  switch (method) {
    case 'GET':
      if (competencyId) {
        return await getCompetency(competencyId);
      }
      return await listCompetencies();
    
    case 'POST':
      return await createCompetency(body);
    
    case 'PUT':
      return await updateCompetency(competencyId, body);
    
    case 'DELETE':
      return await deleteCompetency(competencyId);
    
    default:
      return response(405, { error: 'Method not allowed' });
  }
}

async function listCompetencies() {
  const result = await dynamodb.scan({
    TableName: COMPETENCIES_TABLE
  }).promise();
  
  return response(200, result.Items);
}

async function getCompetency(id) {
  const result = await dynamodb.get({
    TableName: COMPETENCIES_TABLE,
    Key: { id }
  }).promise();
  
  if (!result.Item) {
    return response(404, { error: 'Competency not found' });
  }
  
  return response(200, result.Item);
}

async function createCompetency(data) {
  const id = generateId();
  const timestamp = new Date().toISOString();
  
  const item = {
    id,
    name: data.name,
    description: data.description || '',
    createdAt: timestamp,
    updatedAt: timestamp
  };
  
  await dynamodb.put({
    TableName: COMPETENCIES_TABLE,
    Item: item
  }).promise();
  
  return response(201, item);
}

async function updateCompetency(id, data) {
  const timestamp = new Date().toISOString();
  
  const result = await dynamodb.update({
    TableName: COMPETENCIES_TABLE,
    Key: { id },
    UpdateExpression: 'SET #name = :name, description = :description, updatedAt = :updatedAt',
    ExpressionAttributeNames: {
      '#name': 'name'
    },
    ExpressionAttributeValues: {
      ':name': data.name,
      ':description': data.description || '',
      ':updatedAt': timestamp
    },
    ReturnValues: 'ALL_NEW'
  }).promise();
  
  return response(200, result.Attributes);
}

async function deleteCompetency(id) {
  await dynamodb.delete({
    TableName: COMPETENCIES_TABLE,
    Key: { id }
  }).promise();
  
  return response(200, { message: 'Competency deleted successfully' });
}

// Job Profile handlers
async function handleJobProfiles(method, event) {
  const body = event.body ? JSON.parse(event.body) : null;
  const profileId = event.pathParameters?.id;

  switch (method) {
    case 'GET':
      if (profileId) {
        return await getJobProfile(profileId);
      }
      return await listJobProfiles();
    
    case 'POST':
      return await createJobProfile(body);
    
    case 'PUT':
      return await updateJobProfile(profileId, body);
    
    case 'DELETE':
      return await deleteJobProfile(profileId);
    
    default:
      return response(405, { error: 'Method not allowed' });
  }
}

async function listJobProfiles() {
  const result = await dynamodb.scan({
    TableName: JOB_PROFILES_TABLE
  }).promise();
  
  return response(200, result.Items);
}

async function getJobProfile(id) {
  const result = await dynamodb.get({
    TableName: JOB_PROFILES_TABLE,
    Key: { id }
  }).promise();
  
  if (!result.Item) {
    return response(404, { error: 'Job profile not found' });
  }
  
  return response(200, result.Item);
}

async function createJobProfile(data) {
  const id = generateId();
  const timestamp = new Date().toISOString();
  
  const item = {
    id,
    title: data.title,
    competencies: data.competencies || [],
    seniorityLevel: data.seniorityLevel,
    description: data.description || '',
    createdAt: timestamp,
    updatedAt: timestamp
  };
  
  await dynamodb.put({
    TableName: JOB_PROFILES_TABLE,
    Item: item
  }).promise();
  
  return response(201, item);
}

async function updateJobProfile(id, data) {
  const timestamp = new Date().toISOString();
  
  const result = await dynamodb.update({
    TableName: JOB_PROFILES_TABLE,
    Key: { id },
    UpdateExpression: 'SET title = :title, competencies = :competencies, seniorityLevel = :seniorityLevel, description = :description, updatedAt = :updatedAt',
    ExpressionAttributeValues: {
      ':title': data.title,
      ':competencies': data.competencies || [],
      ':seniorityLevel': data.seniorityLevel,
      ':description': data.description || '',
      ':updatedAt': timestamp
    },
    ReturnValues: 'ALL_NEW'
  }).promise();
  
  return response(200, result.Attributes);
}

async function deleteJobProfile(id) {
  await dynamodb.delete({
    TableName: JOB_PROFILES_TABLE,
    Key: { id }
  }).promise();
  
  return response(200, { message: 'Job profile deleted successfully' });
}

// Question suggestion algorithm
async function handleSuggestQuestions(event) {
  const body = JSON.parse(event.body);
  const { profileId } = body;
  
  // Get the job profile
  const profileResult = await dynamodb.get({
    TableName: JOB_PROFILES_TABLE,
    Key: { id: profileId }
  }).promise();
  
  if (!profileResult.Item) {
    return response(404, { error: 'Job profile not found' });
  }
  
  const profile = profileResult.Item;
  
  // Get all questions
  const questionsResult = await dynamodb.scan({
    TableName: QUESTIONS_TABLE
  }).promise();
  
  const questions = questionsResult.Items;
  
  // Score and rank questions
  const scoredQuestions = questions.map(question => {
    let score = 0;
    
    // Competency matching (main factor)
    const matchingCompetencies = question.competencies.filter(comp => 
      profile.competencies.includes(comp)
    );
    score += matchingCompetencies.length * 10;
    
    // Seniority level matching
    if (question.seniorityLevel === profile.seniorityLevel) {
      score += 5;
    } else {
      // Penalize if too far apart
      const levels = ['Junior', 'Mid', 'Senior', 'Lead', 'Principal'];
      const questionLevel = levels.indexOf(question.seniorityLevel);
      const profileLevel = levels.indexOf(profile.seniorityLevel);
      const difference = Math.abs(questionLevel - profileLevel);
      score -= difference * 2;
    }
    
    return {
      ...question,
      score,
      matchingCompetencies
    };
  });
  
  // Sort by score (highest first) and filter out negative scores
  const suggestions = scoredQuestions
    .filter(q => q.score > 0)
    .sort((a, b) => b.score - a.score);
  
  return response(200, {
    profile,
    suggestions
  });
}

// Utility functions
function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function response(statusCode, body) {
  return {
    statusCode,
    headers,
    body: JSON.stringify(body)
  };
}
