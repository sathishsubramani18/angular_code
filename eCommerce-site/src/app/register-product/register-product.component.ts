import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { AddEditItemsComponent } from '../add-edit-items/add-edit-items.component';
import { MemberService } from '../services/member.service';

@Component({
  selector: 'app-register-product',
  standalone: true,
  imports: [CommonModule, AddEditItemsComponent],
  templateUrl: './register-product.component.html',
  styleUrl: './register-product.component.scss'
})
export class RegisterProductComponent {
  constructor(private memberservice: MemberService){}
  roles: string[] = [];
  gridData :any= [];
  @ViewChild('addRoleModal') addRoleModal!: AddEditItemsComponent;

  openAddRoleModal() {
    this.addRoleModal.open();
  }

  handleRoleAdded(role: any) {
    this.roles.push(role);
    console.log('Role added:', role);
    // Save to backend if needed
  }
  getMemberDetails(){
    this.memberservice.getMemberDetails().subscribe(
      (data: any) => {
        this.gridData = data;
      }
    )
  }
  
  ngOnInit(){
    console.log("members");
    this.getMemberDetails();
  }
}
