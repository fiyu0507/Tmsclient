import { Temporal } from "@js-temporal/polyfill";
export interface Student {
readonly id: string;
name: string;
enrollmentDate: Temporal.Instant;
gpa?: number; // Optional undefined until the student receives a grade
}
Create models/course.model.ts:
import { Temporal } from "@js-temporal/polyfill";
export interface Course {
readonly id: string;
title: string;
capacity: number;
startDate?: Temporal.PlainDate;
}
Create models/enrollment.model.ts:
import { Temporal } from "@js-temporal/polyfill";
export interface EnrollmentRecord {
readonly studentId: string;
readonly courseCode: string;
enrolledAt: Temporal.Instant;
}