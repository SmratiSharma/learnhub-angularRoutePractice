import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CoursesList } from './courses-list/courses-list';
import { CourseDetail } from './course-detail/course-detail';
import { Overview } from './course-detail/overview/overview';
import { Lessons } from './course-detail/lessons/lessons';

const routes: Routes = [
  { path: '', component: CoursesList },

  {
    path: ':courseId',
    component: CourseDetail,
    children: [
      { path: 'overview', component: Overview },
      { path: 'lessons', component: Lessons }
    ]
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoursesRoutingModule {}
