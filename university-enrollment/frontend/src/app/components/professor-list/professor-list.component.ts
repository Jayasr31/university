import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { ApiService } from '../../services/api.service';
import { Professor } from '../../models/models';

@Component({
  selector: 'app-professor-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatTableModule, MatButtonModule,
    MatIconModule, MatInputModule, MatFormFieldModule, MatCardModule,
    MatSnackBarModule, MatDialogModule],
  templateUrl: './professor-list.component.html',
  styleUrls: ['./professor-list.component.scss']
})
export class ProfessorListComponent implements OnInit {
  professors: Professor[] = [];
  displayedColumns = ['name', 'department', 'actions'];
  form: FormGroup;
  editingId: number | null = null;
  showForm = false;

  constructor(private api: ApiService, private fb: FormBuilder, private snack: MatSnackBar) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      department: ['', Validators.required]
    });
  }

  ngOnInit() { this.load(); }

  load() {
    this.api.getProfessors().subscribe(data => this.professors = data);
  }

  openAdd() { this.editingId = null; this.form.reset(); this.showForm = true; }

  openEdit(p: Professor) {
    this.editingId = p.professorId!;
    this.form.patchValue({ name: p.name, department: p.department });
    this.showForm = true;
  }

  save() {
    if (this.form.invalid) return;
    const val = this.form.value as Professor;
    if (this.editingId) {
      val.professorId = this.editingId;
      this.api.updateProfessor(this.editingId, val).subscribe(() => {
        this.snack.open('Professor updated!', 'Close', { duration: 3000 });
        this.load(); this.showForm = false;
      });
    } else {
      this.api.createProfessor(val).subscribe(() => {
        this.snack.open('Professor added!', 'Close', { duration: 3000 });
        this.load(); this.showForm = false;
      });
    }
  }

  delete(id: number) {
    if (!confirm('Delete this professor?')) return;
    this.api.deleteProfessor(id).subscribe(() => {
      this.snack.open('Professor deleted.', 'Close', { duration: 3000 });
      this.load();
    });
  }
}
