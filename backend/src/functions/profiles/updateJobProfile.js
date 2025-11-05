const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, UpdateCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

exports.handler = async (event) => {
  try {
    const profileId = event.pathParameters.profileId;
    const body = JSON.parse(event.body);
    
    // Check if profile exists
    const getCommand = new GetCommand({
      TableName: process.env.JOB_PROFILES_TABLE,
      Key: { profileId }
    });
    
    const existingProfile = await docClient.send(getCommand);
    if (!existingProfile.Item) {
      return {
        statusCode: 404,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({ error: 'Job profile not found' })
      };
    }
    
    // Build update expression
    const updateExpressions = [];
    const expressionAttributeNames = {};
    const expressionAttributeValues = {};
    
    if (body.title !== undefined) {
      updateExpressions.push('#title = :title');
      expressionAttributeNames['#title'] = 'title';
      expressionAttributeValues[':title'] = body.title;
    }
    
    if (body.seniorityLevel !== undefined) {
      updateExpressions.push('#seniorityLevel = :seniorityLevel');
      expressionAttributeNames['#seniorityLevel'] = 'seniorityLevel';
      expressionAttributeValues[':seniorityLevel'] = body.seniorityLevel;
    }
    
    if (body.requiredCompetencies !== undefined) {
      updateExpressions.push('#requiredCompetencies = :requiredCompetencies');
      expressionAttributeNames['#requiredCompetencies'] = 'requiredCompetencies';
      expressionAttributeValues[':requiredCompetencies'] = body.requiredCompetencies;
    }
    
    if (body.description !== undefined) {
      updateExpressions.push('#description = :description');
      expressionAttributeNames['#description'] = 'description';
      expressionAttributeValues[':description'] = body.description;
    }
    
    updateExpressions.push('#updatedAt = :updatedAt');
    expressionAttributeNames['#updatedAt'] = 'updatedAt';
    expressionAttributeValues[':updatedAt'] = new Date().toISOString();
    
    const updateCommand = new UpdateCommand({
      TableName: process.env.JOB_PROFILES_TABLE,
      Key: { profileId },
      UpdateExpression: 'SET ' + updateExpressions.join(', '),
      ExpressionAttributeNames: expressionAttributeNames,
      ExpressionAttributeValues: expressionAttributeValues,
      ReturnValues: 'ALL_NEW'
    });
    
    const result = await docClient.send(updateCommand);
    
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify(result.Attributes)
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({ error: 'Failed to update job profile', details: error.message })
    };
  }
};
