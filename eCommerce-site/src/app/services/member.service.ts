import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MemberService {
  private apiUrl = 'https://localhost:7296/api/Register';
  constructor(private http: HttpClient) { }

  getMemberDetails(){
    return this.http.get(this.apiUrl+'/Members');
  }
  addMember(payload:any){
    return this.http.post<any>((this.apiUrl+'/Members'), payload);
  }
}
