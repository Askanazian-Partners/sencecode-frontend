import { Component, OnInit } from '@angular/core';
// import {ConfirmationModalComponent} from "../../templates/confirmation-modal/confirmation-modal.component";
// import {NotificationModalComponent} from "../../templates/notification-modal/notification-modal.component";
// import {Person} from "../../../entity/Person";
import { PersonModel } from "../../../model/person.model"
import * as _ from 'lodash';
import {HttpErrorResponse} from "@angular/common/http";
import {PersonContrllerService} from "../../../service/rest-api/person-controller/person-controller.service";
// import {BsModalService} from "ngx-bootstrap";

@Component({
  selector: 'app-person',
  templateUrl: './person.component.html',
  styleUrls: ['./person.component.css']
})
export class PersonComponent implements OnInit {

  public items: Array<PersonModel> = [];
  public isLoaded = false;
  public editRowId = -1;

  // public newPerson: Person = new Person({});
  // public editedPerson: Person = new Person({});

  // constructor(private apiService: ApiService, private modalService: BsModalService) {
  // }
  constructor(private personService: PersonContrllerService) {
  }

  ngOnInit() {
    this.getPerson();
  }

  getPerson(): void {
    this.personService.getAllPersons().subscribe(objects => {
      this.items = objects;
      this.isLoaded = true;
    });
  }

  // addPerson(): void {
  //   const body = `{
  //       \"ssn\": "${this.newPerson.ssn}",
  //       \"code\": "${this.newPerson.code}",
  //       \"firstName\": "${this.newPerson.firstName}",
  //       \"lastName\": "${this.newPerson.lastName}",
  //       \"middleName\": "${this.newPerson.middleName}",
  //       \"email\": "${this.newPerson.email}",
  //       \"cell\": "${this.newPerson.cell}",
  //       \"birthday\":  '2018-5-10',
  //       \"state\": "${this.newPerson.state}",
  //       \"tin\": "${this.newPerson.tin}",
  //       \"recorderUuid\": "${this.newPerson.recorderUuid}",

  //       }`;
  //   this.apiService.addPerson(JSON.parse(body))
  //     .subscribe(() => {
  //       this.newPerson = new Person({});
  //       this.getPerson();
  //     });
  // }

  // copyPerson(id: number): void {
  //   const object: Person[] = _.filter(this.items, {'id': id});
  //   const body = `{
  //     \"id\": ${id},
  //     \"nameInitialArm\": \"${object[0].nameInitialArm} (copy)\",
  //     \"nameInitialRus\": \"${object[0].nameInitialRus} (copy)\",
  //     \"nameInitialEng\": \"${object[0].nameInitialEng} (copy)\",
  //     \"nameFinalArm\": \"${object[0].nameFinalArm} (copy)\",
  //     \"nameFinalRus\": \"${object[0].nameFinalRus} (copy)\",
  //     \"nameFinalEng\": \"${object[0].nameFinalEng} (copy)\",
  //     \"reviewState\": ${object[0].inReviewState}
  //     }`;
  //   console.log(body);
  //   this.apiService.addPerson(JSON.parse(body))
  //     .subscribe(() => {
  //         this.getPerson();
  //       }, (err: HttpErrorResponse) => {
  //         if (err.status === 409) {
  //           this.showNotification(err.status, err.error);
  //         }
  //         console.log(err.status + ' ' + err.error);
  //       }
  //     );
  // }

  // editPerson(uuid: number): void {
  //   this.editRowId = uuid;
  //   const object: Person[] = _.filter(this.items, {'uuid': uuid});
  //   this.editedPerson = new Person({

  //     'ssn': object[0].ssn,
  //     'code': object[0].code,
  //     'firstName': object[0].firstName,
  //     'lastName': object[0].lastName,
  //     'middleName': object[0].middleName,
  //     'email': object[0].email,
  //     'cell': object[0].cell,
  //     'state': object[0].state,
  //     'tin': object[0].tin,
  //     'recorderUuid': object[0].recorderUuid
  //   });
  // }

  removePerson(uuid: string, text: string): void {
    // this.showConfirmationModal(uuid, text);
  }

  // edit(uuid: string): void {
  //   if (false) {
  //   } else {
  //     const body = `{
  //       \"uuid\": ${uuid}
  //       ${this.editedPerson.ssn === '' ? '' : `,\"ssn\": "${this.editedPerson.ssn}"`}
  //       ${this.editedPerson.code === '' ? '' : `,\"code\": "${this.editedPerson.code}"`}
  //       ${this.editedPerson.firstName === '' ? '' : `,\"firstName\": "${this.editedPerson.firstName}"`}
  //       ${this.editedPerson.lastName === '' ? '' : `,\"lastName\": "${this.editedPerson.lastName}"`}
  //       ${this.editedPerson.middleName === '' ? '' : `,\"middleName\": "${this.editedPerson.middleName}"`}
  //       ${this.editedPerson.email === '' ? '' : `,\"email\": "${this.editedPerson.email}"`}
  //       ${this.editedPerson.cell === '' ? '' : `,\"cell\": "${this.editedPerson.cell}"`}
  //       ${this.editedPerson.email === '' ? '' : `,\"email\": "${this.editedPerson.email}"`}
  //       ${this.editedPerson.birthday === '' ? '' : `,\"birthday\": "${this.editedPerson.birthday}"`}
  //       ${this.editedPerson.tin === '' ? '' : `,\"tin\": "${this.editedPerson.tin}"`}
  //       }`;
  //     this.apiService.editPerson(JSON.parse(body))
  //       .subscribe(() => {
  //         this.editedPerson = new Person({});
  //         this.editRowId = -1;
  //         this.getPerson();
  //       });
  //   }
  // }

  cancleEdit() {
    this.editRowId = -1;
  }

  // remove(id: string): void {
  //   this.personService.removePerson(id)
  //     .subscribe(() => {
  //         this.getPerson();
  //       }
  //     );
  // }


  // public showNotification(code: number, error: string) {
  //   const modal = this.modalService.show(NotificationModalComponent);
  //   (<NotificationModalComponent>modal.content).showNotificationModal(
  //     'Սխալի մասին հաղորդագրություն',
  //     error
  //   );
  // }

  // public showConfirmationModal(uuid: string, text: string): void {
  //   const modal = this.modalService.show(ConfirmationModalComponent);
  //   (<ConfirmationModalComponent>modal.content).showConfirmationModal(
  //     'Հեռացնել գրառումը',
  //     'Ցանկանում եք հեռացնել <span class="attention-text">' + text + '</span> գրառումը?'
  //   );

  //   (<ConfirmationModalComponent>modal.content).onClose.subscribe(result => {
  //     if (result === true) {
  //       this.remove(uuid);
  //     } else if (result === false) {
  //       // when pressed No
  //     } else {
  //       // When closing the modal without no or yes
  //     }
  //   });
  // }

}
