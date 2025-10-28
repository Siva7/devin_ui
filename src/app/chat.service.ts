import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface ChatRequest {
  message: string;
  conversation_id?: string;
}

interface ChatResponse {
  response: string;
  conversation_id: string;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private apiUrl = 'http://localhost:8000/api/chat';

  constructor(private http: HttpClient) { }

  sendMessage(message: string, conversationId?: string): Observable<ChatResponse> {
    const request: ChatRequest = {
      message,
      conversation_id: conversationId
    };
    return this.http.post<ChatResponse>(this.apiUrl, request);
  }

  checkHealth(): Observable<any> {
    return this.http.get('http://localhost:8000/health');
  }
}
