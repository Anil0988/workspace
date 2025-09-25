package com.examly.springapp.model;

import javax.persistence.*;

@Entity
@Table(name = "feedback")
public class Feedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String courseName;
    private String instructorName;
    private int rating;
    private String comments;
    private String studentId;

    public Feedback() {
    }

    public Feedback(String courseName, String instructorName, int rating, String comments, String studentId) {
        this.courseName = courseName;
        this.instructorName = instructorName;
        this.rating = rating;
        this.comments = comments;
        this.studentId = studentId;
    }

    public Long getId() {
        return id;
    }

    public String getCourseName() {
        return courseName;
    }

    public String getInstructorName() {
        return instructorName;
    }

    public int getRating() {
        return rating;
    }

    public String getComments() {
        return comments;
    }

    public String getStudentId() {
        return studentId;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setCourseName(String courseName) {
        this.courseName = courseName;
    }

    public void setInstructorName(String instructorName) {
        this.instructorName = instructorName;
    }

    public void setRating(int rating) {
        this.rating = rating;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public void setStudentId(String studentId) {
        this.studentId = studentId;
    }
}
