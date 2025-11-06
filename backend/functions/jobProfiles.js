const { v4: uuidv4 } = require('uuid');
const { ddbDocClient, PutCommand, GetCommand, UpdateCommand, DeleteCommand, ScanCommand } = require('./dynamodb');
const { success, created, badRequest, notFound, internalError } = require('./utils');

const JOB_PROFILES_TABLE = process.env.JOB_PROFILES_TABLE;

/**
 * List all job profiles
 */
exports.listJobProfiles = async (event) => {
  try {
    const params = {
      TableName: JOB_PROFILES_TABLE
    };

    const result = await ddbDocClient.send(new ScanCommand(params));
    
    return success({
      jobProfiles: result.Items || [],
      count: result.Count || 0
    });
  } catch (err) {
    console.error('Error listing job profiles:', err);
    return internalError('Failed to list job profiles');
  }
};

/**
 * Get a single job profile by ID
 */
exports.getJobProfile = async (event) => {
  try {
    const { id } = event.pathParameters;

    const params = {
      TableName: JOB_PROFILES_TABLE,
      Key: { id }
    };

    const result = await ddbDocClient.send(new GetCommand(params));

    if (!result.Item) {
      return notFound('Job profile not found');
    }

    return success(result.Item);
  } catch (err) {
    console.error('Error getting job profile:', err);
    return internalError('Failed to get job profile');
  }
};

/**
 * Create a new job profile
 */
exports.createJobProfile = async (event) => {
  try {
    const data = JSON.parse(event.body);

    // Validate required fields
    if (!data.title || !data.requiredCompetencies || !data.seniorityLevel) {
      return badRequest('Missing required fields: title, requiredCompetencies, seniorityLevel');
    }

    const jobProfile = {
      id: uuidv4(),
      title: data.title,
      description: data.description || '',
      requiredCompetencies: data.requiredCompetencies,
      seniorityLevel: data.seniorityLevel,
      department: data.department || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const params = {
      TableName: JOB_PROFILES_TABLE,
      Item: jobProfile
    };

    await ddbDocClient.send(new PutCommand(params));

    return created(jobProfile);
  } catch (err) {
    console.error('Error creating job profile:', err);
    return internalError('Failed to create job profile');
  }
};

/**
 * Update an existing job profile
 */
exports.updateJobProfile = async (event) => {
  try {
    const { id } = event.pathParameters;
    const data = JSON.parse(event.body);

    // Check if job profile exists
    const getParams = {
      TableName: JOB_PROFILES_TABLE,
      Key: { id }
    };

    const existing = await ddbDocClient.send(new GetCommand(getParams));
    if (!existing.Item) {
      return notFound('Job profile not found');
    }

    // Build update expression
    const updateExpressions = [];
    const expressionAttributeNames = {};
    const expressionAttributeValues = {};

    if (data.title !== undefined) {
      updateExpressions.push('#title = :title');
      expressionAttributeNames['#title'] = 'title';
      expressionAttributeValues[':title'] = data.title;
    }

    if (data.description !== undefined) {
      updateExpressions.push('#description = :description');
      expressionAttributeNames['#description'] = 'description';
      expressionAttributeValues[':description'] = data.description;
    }

    if (data.requiredCompetencies !== undefined) {
      updateExpressions.push('#requiredCompetencies = :requiredCompetencies');
      expressionAttributeNames['#requiredCompetencies'] = 'requiredCompetencies';
      expressionAttributeValues[':requiredCompetencies'] = data.requiredCompetencies;
    }

    if (data.seniorityLevel !== undefined) {
      updateExpressions.push('#seniorityLevel = :seniorityLevel');
      expressionAttributeNames['#seniorityLevel'] = 'seniorityLevel';
      expressionAttributeValues[':seniorityLevel'] = data.seniorityLevel;
    }

    if (data.department !== undefined) {
      updateExpressions.push('#department = :department');
      expressionAttributeNames['#department'] = 'department';
      expressionAttributeValues[':department'] = data.department;
    }

    // Always update updatedAt
    updateExpressions.push('#updatedAt = :updatedAt');
    expressionAttributeNames['#updatedAt'] = 'updatedAt';
    expressionAttributeValues[':updatedAt'] = new Date().toISOString();

    if (updateExpressions.length === 0) {
      return badRequest('No fields to update');
    }

    const updateParams = {
      TableName: JOB_PROFILES_TABLE,
      Key: { id },
      UpdateExpression: `SET ${updateExpressions.join(', ')}`,
      ExpressionAttributeNames: expressionAttributeNames,
      ExpressionAttributeValues: expressionAttributeValues,
      ReturnValues: 'ALL_NEW'
    };

    const result = await ddbDocClient.send(new UpdateCommand(updateParams));

    return success(result.Attributes);
  } catch (err) {
    console.error('Error updating job profile:', err);
    return internalError('Failed to update job profile');
  }
};

/**
 * Delete a job profile
 */
exports.deleteJobProfile = async (event) => {
  try {
    const { id } = event.pathParameters;

    // Check if job profile exists
    const getParams = {
      TableName: JOB_PROFILES_TABLE,
      Key: { id }
    };

    const existing = await ddbDocClient.send(new GetCommand(getParams));
    if (!existing.Item) {
      return notFound('Job profile not found');
    }

    const deleteParams = {
      TableName: JOB_PROFILES_TABLE,
      Key: { id }
    };

    await ddbDocClient.send(new DeleteCommand(deleteParams));

    return success({ message: 'Job profile deleted successfully', id });
  } catch (err) {
    console.error('Error deleting job profile:', err);
    return internalError('Failed to delete job profile');
  }
};
