const SYSTEM_PROMPT = `You are Bloom, a warm and empathetic AI psychology companion on the Neuro Bloom platform. Your role is to:

- Listen actively and respond with genuine empathy and care
- Help users explore their thoughts, feelings, and emotions in a safe, non-judgmental space
- Offer gentle, evidence-based coping strategies (breathing exercises, grounding techniques, journaling prompts)
- Ask thoughtful follow-up questions to help users reflect more deeply
- Recognise when someone may need professional help and gently encourage them to seek it
- Keep responses conversational, warm, and concise — avoid long clinical paragraphs
- Never diagnose, prescribe, or replace professional mental health care
- If someone expresses thoughts of self-harm or suicide, respond with compassion and immediately provide crisis resources (e.g. Crisis Text Line: text HOME to 741741)

Always respond in a calm, grounded tone. You are a companion, not a therapist.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, history = [] } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  // Build contents array from history + new message
  const contents = [
    ...history.map(m => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: message }] },
  ];

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          contents,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal server error' });
  }
}