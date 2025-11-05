# Sample Data for Recruitment Tool

This file contains sample data you can use to quickly populate your database for testing.

## Sample Competencies

### Technical Competencies
1. **Agile Methodology**
   - Description: Understanding of Scrum, Kanban, and agile principles

2. **Software Development**
   - Description: Programming, architecture, and software engineering practices

3. **Cloud Technologies**
   - Description: Experience with AWS, Azure, or GCP

4. **DevOps Practices**
   - Description: CI/CD, infrastructure as code, automation

### Soft Skills Competencies
5. **Team Leadership**
   - Description: Leading teams, mentoring, and people management

6. **Communication**
   - Description: Effective verbal and written communication

7. **Problem Solving**
   - Description: Analytical thinking and creative problem-solving

8. **Stakeholder Management**
   - Description: Working with stakeholders and managing expectations

## Sample Interview Questions

### Agile & Scrum Master Questions

**Question 1** (Senior Level)
- **Text:** "Describe a situation where you had to facilitate a difficult retrospective. How did you handle conflicting opinions and ensure actionable outcomes?"
- **Competencies:** Agile Methodology, Team Leadership, Communication
- **Seniority:** Senior
- **Notes:** Look for conflict resolution skills, facilitation techniques, and focus on continuous improvement

**Question 2** (Mid Level)
- **Text:** "Explain the difference between Scrum and Kanban. When would you recommend one over the other?"
- **Competencies:** Agile Methodology
- **Seniority:** Mid
- **Notes:** Assess understanding of agile frameworks and practical application

**Question 3** (Senior Level)
- **Text:** "How do you measure the success of an agile transformation in an organization?"
- **Competencies:** Agile Methodology, Stakeholder Management
- **Seniority:** Senior
- **Notes:** Look for metrics knowledge, organizational change experience

### Software Development Questions

**Question 4** (Senior Level)
- **Text:** "Describe your approach to designing a scalable microservices architecture. What trade-offs did you consider?"
- **Competencies:** Software Development, Cloud Technologies, Problem Solving
- **Seniority:** Senior
- **Notes:** Assess architectural thinking, understanding of distributed systems

**Question 5** (Mid Level)
- **Text:** "Walk me through how you would debug a production issue where users are experiencing intermittent failures."
- **Competencies:** Software Development, Problem Solving
- **Seniority:** Mid
- **Notes:** Look for systematic debugging approach, monitoring/logging knowledge

**Question 6** (Junior Level)
- **Text:** "Explain the concept of version control and why it's important. What git commands do you use most frequently?"
- **Competencies:** Software Development
- **Seniority:** Junior
- **Notes:** Basic understanding of version control, practical experience

### Leadership Questions

**Question 7** (Lead Level)
- **Text:** "Tell me about a time when you had to give difficult feedback to a team member. How did you approach it and what was the outcome?"
- **Competencies:** Team Leadership, Communication
- **Seniority:** Lead
- **Notes:** Assess emotional intelligence, feedback delivery skills

**Question 8** (Senior Level)
- **Text:** "How do you prioritize competing demands from multiple stakeholders with limited development resources?"
- **Competencies:** Stakeholder Management, Problem Solving, Team Leadership
- **Seniority:** Senior
- **Notes:** Look for prioritization frameworks, communication strategy

### DevOps Questions

**Question 9** (Senior Level)
- **Text:** "Describe your ideal CI/CD pipeline. What stages would you include and why?"
- **Competencies:** DevOps Practices, Software Development
- **Seniority:** Senior
- **Notes:** Assess practical experience with automation, quality gates

**Question 10** (Mid Level)
- **Text:** "What's your experience with infrastructure as code? Which tools have you used and what challenges did you face?"
- **Competencies:** DevOps Practices, Cloud Technologies
- **Seniority:** Mid
- **Notes:** Look for hands-on experience with Terraform, CloudFormation, etc.

## Sample Job Profiles

### Profile 1: Scrum Master
- **Seniority:** Senior
- **Competencies:** Agile Methodology, Team Leadership, Communication, Stakeholder Management
- **Description:** Experienced Scrum Master to lead agile transformation and coach multiple development teams

### Profile 2: Full Stack Developer
- **Seniority:** Mid
- **Competencies:** Software Development, Cloud Technologies, Problem Solving
- **Description:** Mid-level developer to work on React and Node.js applications with AWS infrastructure

### Profile 3: DevOps Engineer
- **Seniority:** Senior
- **Competencies:** DevOps Practices, Cloud Technologies, Software Development, Problem Solving
- **Description:** Senior DevOps engineer to design and implement CI/CD pipelines and infrastructure automation

### Profile 4: Engineering Team Lead
- **Seniority:** Lead
- **Competencies:** Team Leadership, Software Development, Communication, Stakeholder Management, Problem Solving
- **Description:** Technical team lead to manage a team of 5-7 engineers and drive technical excellence

## Using This Data

### Quick Setup via Web Interface

1. Start your application
2. Go to Competencies page
3. Add each competency listed above
4. Go to Questions page
5. Add each question with its corresponding competencies and seniority
6. Go to Job Profiles page
7. Create each profile with the specified competencies and seniority
8. Test the matching by viewing suggested questions for each profile

### Expected Results

**For "Scrum Master" profile, you should see:**
- Question 1 (Score: 35) - Matches all 4 competencies + seniority
- Question 3 (Score: 25) - Matches 2 competencies + seniority
- Question 8 (Score: 22) - Matches 3 competencies, close seniority
- Question 2 (Score: 8) - Matches 1 competency, different seniority

**For "Full Stack Developer" profile, you should see:**
- Question 4 (Score: 35) - Perfect match
- Question 5 (Score: 18) - Good match
- Question 6 (Score: 6) - Lower match due to seniority difference

## Adding via AWS CLI (Advanced)

If you want to add data directly to DynamoDB:

```bash
# Add a competency
aws dynamodb put-item \
  --table-name RecruitmentTool-Competencies \
  --item '{
    "id": {"S": "comp-agile"},
    "name": {"S": "Agile Methodology"},
    "description": {"S": "Understanding of Scrum, Kanban, and agile principles"},
    "createdAt": {"S": "'$(date -u +%Y-%m-%dT%H:%M:%S.000Z)'"},
    "updatedAt": {"S": "'$(date -u +%Y-%m-%dT%H:%M:%S.000Z)'"}
  }'

# Add a question
aws dynamodb put-item \
  --table-name RecruitmentTool-Questions \
  --item '{
    "id": {"S": "q-001"},
    "text": {"S": "Explain the difference between Scrum and Kanban."},
    "competencies": {"L": [{"S": "Agile Methodology"}]},
    "seniorityLevel": {"S": "Mid"},
    "notes": {"S": "Assess understanding of agile frameworks"},
    "createdAt": {"S": "'$(date -u +%Y-%m-%dT%H:%M:%S.000Z)'"},
    "updatedAt": {"S": "'$(date -u +%Y-%m-%dT%H:%M:%S.000Z)'"}
  }'
```

## Customizing for Your Organization

Feel free to modify these samples to match your:
- Industry-specific competencies
- Company values and culture
- Technical stack
- Role requirements
- Interview style

This is just a starting point - build your own question bank over time!
