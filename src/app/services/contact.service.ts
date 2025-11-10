import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface Contact {
  Id?: number;
  FirstName: string;
  LastName: string;
  Email?: string;
  PhoneNumber?: string;
  Address?: string;
  City?: string;
  State?: string;
  Country?: string;
  PostalCode?: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private base = 'http://localhost:5193/api/Contacts/GetAll'; // change to your API url

  
  constructor(private http: HttpClient) {}

  getAll(orderBy = 'CreatedAt', desc = true): Observable<Contact[]> {
    return this.http.get<Contact[]>(`${this.base}?orderBy=${orderBy}&desc=${desc}`);
  }
  get(id: number) { return this.http.get<Contact>(`${this.base}/${id}`); }
  add(contact: Contact): Observable<Contact> {
    return this.http.post<Contact>(`${environment.serverUrl}api/Contacts/Save`, contact);
  }
    update(id: number, contact: Contact)
     { return this.http.put(`${environment.serverUrl}api/Contacts/Update${id}`, contact); }
  delete(id: number) 
  { return this.http.delete(`${environment.serverUrl}api/Contacts/Delete${id}`); }
}
