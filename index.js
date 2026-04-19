const OpenAI = require("openai")
require('dotenv').config()

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
})

// async function main() {
//   const completion = await openai.chat.completions.create({
//     model: "z-ai/glm-4.5-air:free",
//     messages: [
//       { role: "user", content: "tall me about how to manage mony?" }
//     ],
//   })

//   console.log(completion.choices[0].message)
// }
// main();
const goal = "";
const durations = "";
const analyzegoal = async () => {
    const prompt = `user want to ${goal} within ${durations} day.
    "challenges":["challenge 1"],
    "motivationalapproach":"...`
    try{
        const completion = await openai.chat.completions.create({
    model: "z-ai/glm-4.5-air:free",
    messages: [
      { role: "user", content: prompt }
    ],
  })

  console.log(completion.choices[0].message)
    } catch (err) {
        console.log(err);
        
    }
    
}
