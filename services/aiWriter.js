const OpenAI = require('openai');
const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

async function generateEmail(lead, campaign) {
  if (!openai) {
    return {
      subject: `${campaign.subject || 'Quick question'} - ${lead.company || 'your company'}`,
      body: `Hi ${lead.name || 'there'},\n\nI came across ${lead.company || 'your company'} and wanted to reach out.\n\n${campaign.template || 'Would love to connect.'}\n\nBest`
    };
  }

  const prompt = `Write a short, personalized cold email to ${lead.name} at ${lead.company}. Subject: ${campaign.subject}. Context: ${campaign.template}. Keep it under 120 words.`;
  const chat = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 200
  });
  
  return {
    subject: campaign.subject,
    body: chat.choices[0].message.content
  };
}

module.exports = { generateEmail };
