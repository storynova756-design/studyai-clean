import axios from "axios";

const API_KEY = process.env.REACT_APP_OPENROUTER_KEY;

export async function askAI(question) {

  const response = await axios.post(

    "https://openrouter.ai/api/v1/chat/completions",

    {
      model: "openai/gpt-3.5-turbo",

      messages: [
        {
          role: "user",
          content: question,
        },
      ],
    },

    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
        "Content-Type": "application/json",
      },
    }
  );

  return response.data.choices[0].message.content;
}