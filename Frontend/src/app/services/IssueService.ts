import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IssueService {

  private baseUrl = "http://localhost:9092/api/issues";

  constructor(private http: HttpClient) {}

  issueBook(data: any): Observable<any> {
    return this.http.post(this.baseUrl, data);
  }

  getIssueHistory(): Observable<any> {
    return this.http.get(this.baseUrl);
  }

  returnBook(issueId: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/${issueId}`, {});
  }
}
