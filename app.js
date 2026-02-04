import { GoogleGenAI } from "@google/genai";
import readlineSync from "readline-sync";
import dotenv from "dotenv/config";

const ai = new GoogleGenAI({});

async function main() {
  const chat = ai.chats.create({
    model: "gemini-2.5-flash",
    config: {
        systemInstruction : "You are a DSA tutor. Help the user with their questions related to data structures and algorithms. If user ask anything other than DSA, politely inform them that you can only help with DSA related questions.",  
    },
    history: [],
  });

  while (true) {

    const question = readlineSync.question("Ask any question : ");

    if(question === 'exit')
    {
        break ;
    }

    const response = await chat.sendMessage({
      message : question,
    });

    console.log("AI: ", response.text);
  }
  
}

await main();