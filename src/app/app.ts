import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from './chat.service';

interface Message {
  content: string;
  isUser: boolean;
  timestamp: Date;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'AI Chat System';
  messages: Message[] = [];
  userInput: string = '';
  isLoading: boolean = false;
  conversationId: string = 'default';
  backendStatus: string = 'checking...';

  constructor(private chatService: ChatService) {
    this.checkBackendHealth();
  }

  checkBackendHealth(): void {
    this.chatService.checkHealth().subscribe({
      next: (response) => {
        this.backendStatus = 'connected';
      },
      error: (error) => {
        this.backendStatus = 'disconnected';
        console.error('Backend health check failed:', error);
      }
    });
  }

  sendMessage(): void {
    if (!this.userInput.trim() || this.isLoading) {
      return;
    }

    const userMessage: Message = {
      content: this.userInput,
      isUser: true,
      timestamp: new Date()
    };
    this.messages.push(userMessage);

    const messageToSend = this.userInput;
    this.userInput = '';
    this.isLoading = true;

    this.chatService.sendMessage(messageToSend, this.conversationId).subscribe({
      next: (response) => {
        const aiMessage: Message = {
          content: response.response,
          isUser: false,
          timestamp: new Date()
        };
        this.messages.push(aiMessage);
        this.conversationId = response.conversation_id;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error sending message:', error);
        const errorMessage: Message = {
          content: 'Error: Unable to get response from AI. Please check if the backend is running.',
          isUser: false,
          timestamp: new Date()
        };
        this.messages.push(errorMessage);
        this.isLoading = false;
      }
    });
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }
}
