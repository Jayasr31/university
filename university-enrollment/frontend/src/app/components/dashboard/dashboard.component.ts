import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ApiService } from '../../services/api.service';
import { CourseStats } from '../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatProgressBarModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  stats: CourseStats[] = [];
  totalEnrolled = 0;
  totalCapacity = 0;
  totalCourses = 0;
  totalProfessors = 0;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.api.getStats().subscribe(data => {
      this.stats = data;
      this.totalCourses = data.length;
      this.totalEnrolled = data.reduce((s, c) => s + c.enrolled, 0);
      this.totalCapacity = data.reduce((s, c) => s + c.capacity, 0);
    });
    this.api.getProfessors().subscribe(p => this.totalProfessors = p.length);
  }

  getProgress(stat: CourseStats): number {
    return stat.capacity ? Math.round((stat.enrolled / stat.capacity) * 100) : 0;
  }

  getProgressColor(stat: CourseStats): string {
    const pct = this.getProgress(stat);
    if (pct >= 100) return 'warn';
    if (pct >= 80) return 'accent';
    return 'primary';
  }
}
