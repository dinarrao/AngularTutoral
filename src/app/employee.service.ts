import { Injectable } from '@angular/core';
import { EmployeeDetails } from './Model/employee';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {

  private employee : EmployeeDetails[] = [
    new EmployeeDetails(1,"Dinar","dinar.raote@gmail.com","It","Active"),
    new EmployeeDetails(2,"Dinar1","dinar1.raote@gmail.com","It","Active"),
    new EmployeeDetails(3,"Dinar2","dinar2.raote@gmail.com","It","Active"),
    new EmployeeDetails(4,"Dinar3","dinar3.raote@gmail.com","It","Active"),
  ]
  
  constructor(){

  }

  
    getdetails(){
      debugger;
     return this.employee; 
    }
}
