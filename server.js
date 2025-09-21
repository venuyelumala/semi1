const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(bodyParser.json());

// Example alumni data (replace with DB query in production)
const alumni = [
  {
    name: 'B Praveen Kumar',
    graduationYear: '2018',
    branch: 'CSE',
    company: 'Google',
    position: 'Software Engineer',
    events: ['Tech Summit', 'AI Meetup']
  },
  // ...more alumni
];

// AI Chatbot endpoint
app.post('/api/chatbot', async (req, res) => {
  const { question } = req.body;
  // Prepare context for LLM
  const context = `Alumni data: ${JSON.stringify(alumni)}\nUser question: ${question}`;
  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are an alumni Q&A assistant.' },
          { role: 'user', content: context }
        ]
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );
    res.json({ answer: response.data.choices[0].message.content });
  } catch (error) {
    res.status(500).json({ error: 'AI response failed', details: error.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
