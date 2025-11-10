import { Component, Inject, OnInit } from '@angular/core';
import { ContactService } from '../../services/contact.service';
import { SharedModule } from '../../shared/shared/shared.module';
import Swal from 'sweetalert2';
import { share } from 'rxjs';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-contacts',
  standalone: true,
  imports: [SharedModule,FormsModule],
    providers:[AuthService],  
  templateUrl: './contacts.component.html',
  styleUrl: './contacts.component.scss'
})
export class ContactsComponent {
contacts: any[] = [];
  highlightId?: number;
  sortBy: string = 'CreatedAt';
  desc: boolean = true;
  constructor(private svc: ContactService,private dialog: MatDialog,private auth:AuthService) {}
ngOnInit() { this.load(); }

  load() {
    this.svc.getAll(this.sortBy, this.desc).subscribe((data: any[]) => this.contacts = data);
  }

  toggleSort(column: string) {
    if (this.sortBy === column) this.desc = !this.desc; else { this.sortBy = column; this.desc = false; }
    this.load();
  }

 
    openAdd(): void {
    const dialogRef = this.dialog.open(ContactAddComponent, {
      width: '800px'
    });
  
    dialogRef.afterClosed().subscribe(result => {
      this.ngOnInit();
    });
  
  }

     openEdit(user: any): void {
    console.log('Edit user:', user);
    const dialogRef = this.dialog.open(ContactEditComponent, {
      width: '800px',
      data :user
    });
  
    dialogRef.afterClosed().subscribe(result => {
      this.ngOnInit();
    });
  }
  

  openDelete(contact:any):void {
    Swal.fire({
      title: 'Are you sure?',
      text: `Do you want to delete user "${contact.username}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'No, cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.svc.delete(contact.id).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'User has been deleted.', 'success');
            this.ngOnInit(); 
          },
          error: () => {
            Swal.fire('Error!', 'Something went wrong.', 'error');
          }
        });
      } else {
        Swal.fire('Cancelled', 'User is safe :)', 'info');
      }
    });
  }


}
@Component({
  selector: 'adduser-page',
  standalone: true,
  imports:[SharedModule],
  templateUrl: './contact-add.component.html',
  styleUrls: ['./contacts.component.scss']

})
export class ContactAddComponent implements OnInit {

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private svc: ContactService,
    public dialogRef: MatDialogRef<ContactAddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      firstName: ["", Validators.required],
      lastName: ["", Validators.required],
      email: ["", Validators.required],
      phoneNumber: ["", Validators.required],
      address: ["", Validators.required],
      city: ["", Validators.required],
      state: ["", Validators.required],
      country: ["", Validators.required],
      postalCode: ["", Validators.required]
    });
   
  }

save() {
  if (this.form.invalid) return;

  const newContact = {
    FirstName: this.form.value.firstName,
    LastName: this.form.value.lastName,
    Email: this.form.value.email,
    PhoneNumber: this.form.value.phoneNumber,
    Address: this.form.value.address,
    City: this.form.value.city,
    State: this.form.value.state,
    Country: this.form.value.country,
    PostalCode: this.form.value.postalCode
  };

  this.svc.add(newContact).subscribe({
    next: (added) => {
      console.log('Contact added successfully:', added);
      this.dialogRef.close({ added });
    },
    error: (err) => {
      console.error('Error adding contact:', err);
      alert('Failed to add contact. Please try again.');
    }
  });
}



  cancel() {
    this.dialogRef.close(); // Close dialog without saving
  }
}

@Component({
  selector: 'edituser-page',
  standalone: true,
  imports:[SharedModule],
  templateUrl: 'contact-edit.component.html',
  styleUrls: ['./contacts.component.scss']

})
export class ContactEditComponent implements OnInit {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private svc: ContactService,
    public dialogRef: MatDialogRef<ContactEditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      firstName: [this.data?.firstName || '', Validators.required],
      lastName: [this.data?.lastName || '', Validators.required],
      email: [this.data?.email || '', Validators.required],
      phoneNumber: [this.data?.phoneNumber || '', Validators.required],
      address: [this.data?.address || '', Validators.required],
      city: [this.data?.city || '', Validators.required],
      state: [this.data?.state || '', Validators.required],
      country: [this.data?.country || '', Validators.required],
      postalCode: [this.data?.postalCode || '', Validators.required]
    });
  }

  update() {
    if (this.form.invalid) return;

const updatedContact = {
   Id: this.data.id,
    FirstName: this.form.value.firstName,
    LastName: this.form.value.lastName,
    Email: this.form.value.email,
    PhoneNumber: this.form.value.phoneNumber,
    Address: this.form.value.address,
    City: this.form.value.city,
    State: this.form.value.state,
    Country: this.form.value.country,
    PostalCode: this.form.value.postalCode
  };
    this.svc.update(this.data.id, updatedContact).subscribe({
  next: (updated: any) => {
    this.dialogRef.close({ updated });
  },
  error: (err: any) => console.error('Error updating contact:', err)
});

  }

  cancel() {
    this.dialogRef.close();
  }

}
