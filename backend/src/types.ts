export interface CourseRow {
    id: number;
    title: string;
    created_at: Date;
}

export interface StepRow {
    id: number;
    course_id: number;     
    title: string;
    note: string | null;  
    resource_url: string | null;
    completed_at: Date | null;
    position: number;
    created_at: Date;
}