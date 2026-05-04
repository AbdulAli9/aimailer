import OpenAI from 'openai';
import type { Target } from '../contexts/SettingsContext';

interface GenerationResult {
  coverLetter: string;
  resumeUpdates: string;
}

export const generateEmailContent = async (
  openAiKey: string,
  temperature: number,
  cvDetails: string,
  target: Target
): Promise<GenerationResult> => {
  if (!openAiKey) {
    throw new Error('OpenAI API key is missing.');
  }

  const openai = new OpenAI({
    apiKey: openAiKey,
    dangerouslyAllowBrowser: true // Essential since we are calling it purely from the browser
  });

  const systemPrompt = `You are an expert career consultant and copywriter.
Your task is twofold based on the user's base CV, the target job, and special requests.
1. Write a highly personalized, human-sounding cover letter or email body. Do NOT use placeholders like [Company Name]. If details are provided, weave them in naturally. If details are missing, write a natural sentence that doesn't rely on them.
2. Suggest 2-3 bullet point updates to the user's base CV to better align with the job description.

Format your response strictly as a JSON object with two keys:
{
  "coverLetter": "The full text of the email/cover letter",
  "resumeUpdates": "Suggested bullet points or changes"
}

Ensure the output is valid JSON. Do not include markdown blocks like \`\`\`json. Just output the raw JSON object.`;

  const userPrompt = `
Here is my base CV / Background:
${cvDetails}

Target Details:
Company Name: ${target.companyName}
Contact Person: ${target.contactName || 'Not provided'}
Job Description: ${target.jobDescription || 'Not provided'}
Special Requests: ${target.specialRequests || 'None'}
`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o', // or gpt-3.5-turbo if preferred
    temperature: temperature,
    response_format: { type: "json_object" },
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ]
  });

  const content = response.choices[0].message.content || '{}';
  try {
    const parsed = JSON.parse(content);
    return {
      coverLetter: parsed.coverLetter || 'Failed to generate cover letter.',
      resumeUpdates: parsed.resumeUpdates || 'No resume updates suggested.'
    };
  } catch (e) {
    throw new Error('Failed to parse AI response.');
  }
};
