const { v4: uuidv4 } = require('uuid');
const { ddbDocClient, PutCommand, GetCommand, UpdateCommand, DeleteCommand, ScanCommand } = require('./dynamodb');
const { success, created, badRequest, notFound, internalError } = require('./utils');

const QUESTIONS_TABLE = process.env.QUESTIONS_TABLE;

/**
 * List all questions
 */
exports.listQuestions = async (event) => {
  try {
    const params = {
      TableName: QUESTIONS_TABLE
    };

    const result = await ddbDocClient.send(new ScanCommand(params));
    
    return success({
      questions: result.Items || [],
      count: result.Count || 0
    });
  } catch (err) {
    console.error('Error listing questions:', err);
    return internalError('Failed to list questions');
  }
};

/**
 * Get a single question by ID
 */
exports.getQuestion = async (event) => {
  try {
    const { id } = event.pathParameters;

    const params = {
      TableName: QUESTIONS_TABLE,
      Key: { id }
    };

    const result = await ddbDocClient.send(new GetCommand(params));

    if (!result.Item) {
      return notFound('Question not found');
    }

    return success(result.Item);
  } catch (err) {
    console.error('Error getting question:', err);
    return internalError('Failed to get question');
  }
};

/**
 * Create a new question
 */
exports.createQuestion = async (event) => {
  try {
    const data = JSON.parse(event.body);

    // Validate required fields
    if (!data.questionText || !data.competencies || !data.seniorityLevel) {
      return badRequest('Missing required fields: questionText, competencies, seniorityLevel');
    }

    const question = {
      id: uuidv4(),
      questionText: data.questionText,
      competencies: data.competencies,
      seniorityLevel: data.seniorityLevel,
      interviewerNotes: data.interviewerNotes || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const params = {
      TableName: QUESTIONS_TABLE,
      Item: question
    };

    await ddbDocClient.send(new PutCommand(params));

    return created(question);
  } catch (err) {
    console.error('Error creating question:', err);
    return internalError('Failed to create question');
  }
};

/**
 * Update an existing question
 */
exports.updateQuestion = async (event) => {
  try {
    const { id } = event.pathParameters;
    const data = JSON.parse(event.body);

    // Check if question exists
    const getParams = {
      TableName: QUESTIONS_TABLE,
      Key: { id }
    };

    const existing = await ddbDocClient.send(new GetCommand(getParams));
    if (!existing.Item) {
      return notFound('Question not found');
    }

    // Build update expression
    const updateExpressions = [];
    const expressionAttributeNames = {};
    const expressionAttributeValues = {};

    if (data.questionText !== undefined) {
      updateExpressions.push('#questionText = :questionText');
      expressionAttributeNames['#questionText'] = 'questionText';
      expressionAttributeValues[':questionText'] = data.questionText;
    }

    if (data.competencies !== undefined) {
      updateExpressions.push('#competencies = :competencies');
      expressionAttributeNames['#competencies'] = 'competencies';
      expressionAttributeValues[':competencies'] = data.competencies;
    }

    if (data.seniorityLevel !== undefined) {
      updateExpressions.push('#seniorityLevel = :seniorityLevel');
      expressionAttributeNames['#seniorityLevel'] = 'seniorityLevel';
      expressionAttributeValues[':seniorityLevel'] = data.seniorityLevel;
    }

    if (data.interviewerNotes !== undefined) {
      updateExpressions.push('#interviewerNotes = :interviewerNotes');
      expressionAttributeNames['#interviewerNotes'] = 'interviewerNotes';
      expressionAttributeValues[':interviewerNotes'] = data.interviewerNotes;
    }

    // Always update updatedAt
    updateExpressions.push('#updatedAt = :updatedAt');
    expressionAttributeNames['#updatedAt'] = 'updatedAt';
    expressionAttributeValues[':updatedAt'] = new Date().toISOString();

    if (updateExpressions.length === 0) {
      return badRequest('No fields to update');
    }

    const updateParams = {
      TableName: QUESTIONS_TABLE,
      Key: { id },
      UpdateExpression: `SET ${updateExpressions.join(', ')}`,
      ExpressionAttributeNames: expressionAttributeNames,
      ExpressionAttributeValues: expressionAttributeValues,
      ReturnValues: 'ALL_NEW'
    };

    const result = await ddbDocClient.send(new UpdateCommand(updateParams));

    return success(result.Attributes);
  } catch (err) {
    console.error('Error updating question:', err);
    return internalError('Failed to update question');
  }
};

/**
 * Delete a question
 */
exports.deleteQuestion = async (event) => {
  try {
    const { id } = event.pathParameters;

    // Check if question exists
    const getParams = {
      TableName: QUESTIONS_TABLE,
      Key: { id }
    };

    const existing = await ddbDocClient.send(new GetCommand(getParams));
    if (!existing.Item) {
      return notFound('Question not found');
    }

    const deleteParams = {
      TableName: QUESTIONS_TABLE,
      Key: { id }
    };

    await ddbDocClient.send(new DeleteCommand(deleteParams));

    return success({ message: 'Question deleted successfully', id });
  } catch (err) {
    console.error('Error deleting question:', err);
    return internalError('Failed to delete question');
  }
};
