import { config } from 'dotenv';
import * as readline from 'readline';
import { ShoppingAgent } from './agent.js';

// Load environment variables
config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3001';

if (!GEMINI_API_KEY) {
  console.error('Error: GEMINI_API_KEY is required in .env file');
  process.exit(1);
}

// Create the shopping agent
const agent = new ShoppingAgent(GEMINI_API_KEY, BACKEND_URL);

// Create readline interface for chat
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log(`
╔═══════════════════════════════════════════════════════════╗
║     AI Shopping Agent - Powered by Gemini                 ║
╠═══════════════════════════════════════════════════════════╣
║  Type your message to chat with the shopping assistant    ║
║  Commands:                                                 ║
║    /reset  - Clear conversation history                   ║
║    /quit   - Exit the chat                                ║
╚═══════════════════════════════════════════════════════════╝

Backend: ${BACKEND_URL}
`);

async function chat(input: string): Promise<void> {
  if (input.trim() === '/quit') {
    console.log('\nGoodbye!');
    rl.close();
    process.exit(0);
  }

  if (input.trim() === '/reset') {
    agent.reset();
    console.log('\n[Conversation reset]\n');
    return;
  }

  if (!input.trim()) return;

  try {
    console.log('\n[Thinking...]\n');
    const response = await agent.chat(input);
    console.log(`\nAssistant: ${response}\n`);
  } catch (error) {
    console.error('\nError:', error instanceof Error ? error.message : error);
  }
}

function prompt(): void {
  rl.question('You: ', async (input) => {
    await chat(input);
    prompt();
  });
}

// Start the chat
prompt();
