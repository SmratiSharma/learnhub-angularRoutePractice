import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  templateUrl: './course-detail.html'
})
export class CourseDetail {
  courseId: string | null = '';

  constructor(private route: ActivatedRoute) {
    this.courseId = this.route.snapshot.paramMap.get('courseId');
  }
}
