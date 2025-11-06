const { v4: uuidv4 } = require('uuid');
const { ddbDocClient, PutCommand, DeleteCommand, ScanCommand, GetCommand } = require('./dynamodb');
const { success, created, badRequest, notFound, internalError } = require('./utils');

const COMPETENCIES_TABLE = process.env.COMPETENCIES_TABLE;

/**
 * List all competencies
 */
exports.listCompetencies = async (event) => {
  try {
    const params = {
      TableName: COMPETENCIES_TABLE
    };

    const result = await ddbDocClient.send(new ScanCommand(params));
    
    return success({
      competencies: result.Items || [],
      count: result.Count || 0
    });
  } catch (err) {
    console.error('Error listing competencies:', err);
    return internalError('Failed to list competencies');
  }
};

/**
 * Create a new competency
 */
exports.createCompetency = async (event) => {
  try {
    const data = JSON.parse(event.body);

    // Validate required fields
    if (!data.name) {
      return badRequest('Missing required field: name');
    }

    const competency = {
      id: uuidv4(),
      name: data.name,
      description: data.description || '',
      category: data.category || 'General',
      createdAt: new Date().toISOString()
    };

    const params = {
      TableName: COMPETENCIES_TABLE,
      Item: competency
    };

    await ddbDocClient.send(new PutCommand(params));

    return created(competency);
  } catch (err) {
    console.error('Error creating competency:', err);
    return internalError('Failed to create competency');
  }
};

/**
 * Delete a competency
 */
exports.deleteCompetency = async (event) => {
  try {
    const { id } = event.pathParameters;

    // Check if competency exists
    const getParams = {
      TableName: COMPETENCIES_TABLE,
      Key: { id }
    };

    const existing = await ddbDocClient.send(new GetCommand(getParams));
    if (!existing.Item) {
      return notFound('Competency not found');
    }

    const deleteParams = {
      TableName: COMPETENCIES_TABLE,
      Key: { id }
    };

    await ddbDocClient.send(new DeleteCommand(deleteParams));

    return success({ message: 'Competency deleted successfully', id });
  } catch (err) {
    console.error('Error deleting competency:', err);
    return internalError('Failed to delete competency');
  }
};
