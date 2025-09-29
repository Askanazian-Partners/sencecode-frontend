import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { PersonModel } from 'src/app/shared/model/person.model';
import { Logger } from 'src/app/shared/service/logger.service';

const log = new Logger('ConfigurationValueControllerService');

@Injectable({
    providedIn: 'root'
  })
export class PersonContrllerService {
    private readonly API_PREFIX = 'http://localhost:8080/api/v1/person';

    constructor(private http: HttpClient) {}

    public getAllPersons(): Observable<PersonModel[]> {
        return this.http
          .get<PersonModel[]>(
            `${this.API_PREFIX}/?fields=*`
          )
          .pipe(
            catchError(err => {
              log.debug(`Fetch vendors config options failed!`);
              return throwError(err);
            })
          );
    } 
}
