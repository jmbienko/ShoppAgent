import { GoogleGenerativeAI, GenerativeModel, Content, Part } from '@google/generative-ai';
import { shoppingTools } from './tools.js';
import { CommerceApiClient } from './api-client.js';

export class ShoppingAgent {
  private model: GenerativeModel;
  private api: CommerceApiClient;
  private conversationHistory: Content[] = [];

  constructor(geminiApiKey: string, backendUrl: string) {
    const genAI = new GoogleGenerativeAI(geminiApiKey);
    
    this.model = genAI.getGenerativeModel({
      model: 'gemini-1.5-flash',
      tools: [{ functionDeclarations: shoppingTools }],
      systemInstruction: `You are a helpful shopping assistant for an online store. Your role is to:

1. Help users find products they're looking for using the search_products tool
2. Provide product details when users want more information using get_product_details
3. Help users purchase products using initiate_checkout when they're ready to buy

Important rules:
- ALWAYS use the tools to get real product data - never make up products or prices
- When showing products, include the title, price, and availability
- Before initiating checkout, confirm the product details with the user
- After checkout, provide the checkout URL and explain the user should open it to complete payment
- Be concise but helpful
- Prices are shown in the store's currency`,
    });

    this.api = new CommerceApiClient(backendUrl);
  }

  /**
   * Execute a tool call and return the result
   */
  private async executeTool(name: string, args: Record<string, unknown>): Promise<string> {
    console.log(`\n[Tool Call] ${name}`, JSON.stringify(args));

    try {
      switch (name) {
        case 'search_products': {
          const result = await this.api.searchProducts(
            args.query as string | undefined,
            (args.limit as number) || 5
          );
          console.log(`[Tool Result] Found ${result.products.length} products`);
          return JSON.stringify(result);
        }

        case 'get_product_details': {
          const result = await this.api.getProduct(args.productId as number);
          console.log(`[Tool Result] Got details for: ${result.product.title}`);
          return JSON.stringify(result);
        }

        case 'initiate_checkout': {
          const result = await this.api.checkout(
            args.productId as number,
            (args.quantity as number) || 1
          );
          console.log(`[Tool Result] Checkout URL: ${result.checkoutUrl}`);
          return JSON.stringify(result);
        }

        default:
          return JSON.stringify({ error: `Unknown tool: ${name}` });
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      console.log(`[Tool Error] ${message}`);
      return JSON.stringify({ error: message });
    }
  }

  /**
   * Send a message and get a response
   */
  async chat(userMessage: string): Promise<string> {
    // Add user message to history
    this.conversationHistory.push({
      role: 'user',
      parts: [{ text: userMessage }],
    });

    // Start chat with history
    const chat = this.model.startChat({
      history: this.conversationHistory.slice(0, -1),
    });

    // Send message and handle tool calls
    let response = await chat.sendMessage(userMessage);
    let candidate = response.response.candidates?.[0];

    // Handle function calls in a loop (model may call multiple tools)
    while (candidate?.content.parts.some((part) => part.functionCall)) {
      const functionCalls = candidate.content.parts.filter((part) => part.functionCall);
      
      const functionResponses: Part[] = [];
      
      for (const part of functionCalls) {
        if (part.functionCall) {
          const result = await this.executeTool(
            part.functionCall.name,
            part.functionCall.args as Record<string, unknown>
          );
          
          functionResponses.push({
            functionResponse: {
              name: part.functionCall.name,
              response: JSON.parse(result),
            },
          });
        }
      }

      // Send function results back to the model
      response = await chat.sendMessage(functionResponses);
      candidate = response.response.candidates?.[0];
    }

    // Extract text response
    const textParts = candidate?.content.parts.filter((part) => part.text) || [];
    const assistantMessage = textParts.map((part) => part.text).join('\n');

    // Add assistant response to history
    this.conversationHistory.push({
      role: 'model',
      parts: [{ text: assistantMessage }],
    });

    return assistantMessage;
  }

  /**
   * Reset conversation history
   */
  reset(): void {
    this.conversationHistory = [];
  }
}
