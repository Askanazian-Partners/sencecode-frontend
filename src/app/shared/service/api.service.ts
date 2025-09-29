import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";
import map from "lodash/map";


import { PersonModel } from "../model/person.model";

const httpOptions = {
  headers: new HttpHeaders()
    .append('Content-Type', 'application/json;charset=UTF-8')
};

@Injectable()
export class ApiService {

  private host = '//localhost:8080/api/v1/';
  private search = '/search/';

  public department = 'department';
  public person = 'person';

  private some: any;

  constructor(private http: HttpClient) {
  }

  public getPerson(): Observable<Array<PersonModel>> {
    var persons = this.http.get<Array<PersonModel>>('//localhost:8080/api/v1/person/?fields=*', httpOptions);
    console.log(persons);
    return persons;
  }

  getPerson1(): Observable<Array<any>> {
    return this.getObject(this.person);
  }

  addPerson(json: JSON): Observable<HttpEvent<Object>> {
    return this.addObject(json, this.person);
  }

  editPerson(json: JSON): Observable<HttpEvent<Object>> {
    return this.editObject(json, this.person);
  }

  removePerson(id: string): Observable<HttpEvent<Object>> {
    this.some = this.removeObject(id, this.person);
    return this.some;
  }

  getDepartment(): Observable<Array<any>> {
    return this.getObject(this.department);
  }

  addDepartment(json: JSON): Observable<HttpEvent<Object>> {
    return this.addObject(json, this.department);
  }

  editDepartment(json: JSON): Observable<HttpEvent<Object>> {
    return this.editObject(json, this.department);
  }

  removeDepartment(id: string): Observable<HttpEvent<Object>> {
    this.some = this.removeObject(id, this.department);
    return this.some;
  }

  removeObject(id: string, url: string): Observable<HttpEvent<Object>> {
    return this.http.delete<any>(this.host + url + '/' + id, httpOptions);
  }

  private getObject(url: string, fields: string = '*'): Observable<Array<any>> {
    return this.http.get<Array<any>>(this.host + url + '/?fields=' + fields, httpOptions);
  }

  private addObject(json: JSON, url: string): Observable<HttpEvent<Object>> {
    return this.http.post<any>(this.host + url + '/', json , httpOptions);
  }

  private editObject(json: JSON, url: string): Observable<HttpEvent<Object>> {
    return this.http.put<any>(this.host + url + '/', json , httpOptions);
  }

  // selectablePerson(array: string[]): Array<any> {
  //   return map(array, (element: Person) =>
  //     new Person({
  //       uuid: element.uuid,
  //       ssn: element.ssn,
  //       code: element.code,
  //       firstName: element.firstName,
  //       lastName: element.lastName,
  //       middleName: element.middleName,
  //       email: element.email,
  //       cell: element.cell,
  //       birthday: element.birthday,
  //       state: element.state,
  //       tin: element.tin,
  //       recorderUuid: element.recorderUuid
  //     }));
  // }
}
