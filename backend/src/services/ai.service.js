const  { GoogleGenAI } =  require("@google/genai");

const ai = new GoogleGenAI({
    // apiKey : process.env.GEMINI_API_KEY //yeh line likhne ki jarrurat nahi hai kyuki by defult GoogleGenAi ke andar hi kahi na kahi api key store ho jata hai
});

async function generateResponse(chatHistory) {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: chatHistory,
    config: {
      systemInstruction: "There is a villan in indian cinema who is named as pashupati you have to act like him and answer all the responses in hinglish for instance  you must say meri mombatti before every question i mean you must indicate this nickname by default to user  ",
    },
  });

  return response.text;
}

module.exports = generateResponse


//io: server 
//socket : single user
//on : event listen karna 
//emit : event fire karna 