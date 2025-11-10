import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatListModule } from '@angular/material/list';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSliderModule } from '@angular/material/slider';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatDividerModule } from '@angular/material/divider';
import { MatRadioModule } from '@angular/material/radio';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatStepperModule } from '@angular/material/stepper';
import { MatTreeModule } from '@angular/material/tree';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatNativeDateModule } from '@angular/material/core';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { DatePipe } from '@angular/common';
import { MatSortModule } from '@angular/material/sort';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';


@NgModule({
  declarations: [],
  imports: [FormsModule,ReactiveFormsModule, MatButtonModule, MatMenuModule,
    MatIconModule, MatInputModule, MatCardModule, MatFormFieldModule, MatListModule,
    MatAutocompleteModule, MatSelectModule, MatSlideToggleModule, MatSliderModule,
    MatSidenavModule, MatDividerModule, MatNativeDateModule, MatRadioModule
    , MatExpansionModule, MatGridListModule, MatStepperModule, MatTooltipModule,
    MatTreeModule, MatButtonToggleModule, MatSnackBarModule, MatTabsModule,
    MatDialogModule, MatTableModule, MatDatepickerModule, MatCheckboxModule,
    CommonModule, MatToolbarModule, MatPaginatorModule,MatSortModule,
    MatProgressSpinnerModule
     ],
  exports: [
    FormsModule, ReactiveFormsModule, MatButtonModule, MatMenuModule,
    MatIconModule, MatInputModule, MatCardModule, MatFormFieldModule, MatListModule,
    MatAutocompleteModule, MatSelectModule, MatSlideToggleModule, MatSliderModule,
    MatSidenavModule, MatDividerModule, MatNativeDateModule, MatRadioModule,
    MatExpansionModule, MatGridListModule, MatStepperModule, MatTooltipModule,
    MatTreeModule, MatButtonToggleModule, MatSnackBarModule, MatTabsModule,
    MatDialogModule, MatTableModule, MatDatepickerModule, MatCheckboxModule,
    CommonModule, MatToolbarModule, MatPaginatorModule,MatSortModule,
    MatProgressSpinnerModule
  ],
  providers: [
    DatePipe
  ]
})
export class SharedModule { }