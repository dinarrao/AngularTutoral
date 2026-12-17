export class EmployeeDetails  implements IEmployee{

    id:number;
    name:string;
    email:string;
    department:string;
    active:string;
    constructor(id:number,name:string,email:string,department:string, active:string){
    this.id=id;
    this.name=name;
    this.email=email;
    this.department=department;
    this.active=active;
    }
        
}
export interface IEmployee{
    id:number;
    name:string;
    email:string;
    department:string;
    active:string;
}