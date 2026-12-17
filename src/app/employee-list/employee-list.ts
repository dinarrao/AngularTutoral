import { Component, Inject , Input} from '@angular/core';
import { EmployeeService } from '../employee.service';
import { EmployeeDetails } from '../Model/employee';
@Component({
  selector: 'app-employee-list',
  imports: [],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeListComponenet {
  
  @Input() message :string='';
  empDetails : EmployeeDetails[] = [];
  // emp = Inject()
  constructor(private emp : EmployeeService){
  this.empDetails =this.emp.getdetails();    
  }


  
 
  }

