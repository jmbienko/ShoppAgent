import 'dotenv/config';
import * as readline from 'readline';
import { GoogleGenerativeAI, Content, Part } from '@google/generative-ai';
import { shoppingTools } from './tools.js';
import { executeTool } from './api-client.js';

// Validate environment
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
if (!GEMINI_API_KEY) {
  console.error('Error: GEMINI_API_KEY is required in .env file');
  process.exit(1);
}

// Initialize Gemini
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: 'gemini-1.5-flash',
  tools: [{ functionDeclarations: shoppingTools }],
  systemInstruction: `You are a helpful shopping assistant for an online store called Halisek.
Your job is to help customers find and purchase products.

IMPORTANT RULES:
1. ALWAYS use the search_products tool to find products - never make up product information
2. ALWAYS use get_product to verify a product's details and availability before checkout
3. ALWAYS use initiate_checkout to generate a checkout link when the user wants to buy
4. Be friendly and helpful, but concise
5. When showing products, include the price and a brief description
6. When the user wants to buy, confirm the product and quantity before initiating checkout
7. After checkout, provide the checkout URL and explain that they can complete their purchase there

Available tools:
- search_products: Find products by search term
- get_product: Get details about a specific product
- initiate_checkout: Generate a checkout URL for purchase`,
});

// Chat history
const history: Content[] = [];

// Process a single turn (may involve multiple tool calls)
async function processUserMessage(userMessage: string): Promise<string> {
  // Add user message to history
  history.push({
    role: 'user',
    parts: [{ text: userMessage }],
  });

  // Start chat with history
  const chat = model.startChat({ history: history.slice(0, -1) });
  
  let response = await chat.sendMessage(userMessage);
  let result = response.response;

  // Handle function calls in a loop
  while (result.candidates?.[0]?.content?.parts?.some((p: Part) => 'functionCall' in p)) {
    const functionCalls = result.candidates[0].content.parts.filter(
      (p: Part): p is Part & { functionCall: { name: string; args: Record<string, unknown> } } => 
        'functionCall' in p
    );

    // Execute all function calls
    const functionResponses: Part[] = [];
    
    for (const part of functionCalls) {
      const { name, args } = part.functionCall;
      console.log(`\n🔧 Calling tool: ${name}`);
      console.log(`   Args: ${JSON.stringify(args)}`);
      
      const toolResult = await executeTool(name, args);
      console.log(`   Result: ${toolResult.substring(0, 200)}${toolResult.length > 200 ? '...' : ''}`);
      
      functionResponses.push({
        functionResponse: {
          name,
          response: { result: toolResult },
        },
      });
    }

    // Send function results back to the model
    response = await chat.sendMessage(functionResponses);
    result = response.response;
  }

  // Extract final text response
  const textResponse = result.candidates?.[0]?.content?.parts
    ?.filter((p: Part): p is Part & { text: string } => 'text' in p)
    ?.map((p) => p.text)
    ?.join('\n') || 'I apologize, but I could not generate a response.';

  // Add assistant response to history
  history.push({
    role: 'model',
    parts: [{ text: textResponse }],
  });

  return textResponse;
}

// Main interactive loop
async function main() {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║     🛒 AI Shopping Agent (Powered by Gemini)              ║
╠═══════════════════════════════════════════════════════════╣
║  I can help you find and purchase products.               ║
║  Try asking:                                              ║
║    - "What products do you have?"                         ║
║    - "I'm looking for a gift set"                         ║
║    - "Tell me more about product 17222"                   ║
║    - "I'd like to buy that"                               ║
║                                                           ║
║  Type 'quit' or 'exit' to end the conversation.           ║
╚═══════════════════════════════════════════════════════════╝
`);

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const askQuestion = () => {
    rl.question('\n👤 You: ', async (input) => {
      const userInput = input.trim();
      
      if (!userInput) {
        askQuestion();
        return;
      }
      
      if (userInput.toLowerCase() === 'quit' || userInput.toLowerCase() === 'exit') {
        console.log('\n👋 Goodbye! Thanks for shopping with us.\n');
        rl.close();
        process.exit(0);
      }

      try {
        const response = await processUserMessage(userInput);
        console.log(`\n🤖 Assistant: ${response}`);
      } catch (error) {
        console.error('\n❌ Error:', error);
      }

      askQuestion();
    });
  };

  askQuestion();
}

main().catch(console.error);
