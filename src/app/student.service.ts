import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
   apiUrl = 'http://localhost:8081/api/auth';

  constructor(private http: HttpClient) {}

 register(data: any) {
  return this.http.post('http://localhost:8081/api/auth/register', data);
}

 login(email: string, id: number) {
  return this.http.post(
    'http://localhost:8081/api/auth/login',
    {
      email: email,
      id: id
    },
    { responseType: 'text' }
  );
}


}
