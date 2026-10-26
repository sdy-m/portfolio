package com.portfolio.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Entity
@Table(name = "profile")
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String title;
    private String tagline;

    @Column(name = "short_introduction")
    private String shortIntroduction;

    @Column(name = "current_role_title")
    private String currentRoleTitle;

    @Column(name = "experience_years")
    private String experienceYears;

    private String bio;

    @Column(name = "career_direction")
    private String careerDirection;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "currently_learning")
    private List<String> currentlyLearning = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    private List<String> goals = new ArrayList<>();

    private String email;
    private String location;

    @Column(name = "github_url")
    private String githubUrl;

    @Column(name = "linkedin_url")
    private String linkedinUrl;

    @Column(name = "resume_url")
    private String resumeUrl;

    protected Profile() {
    }

    public void update(
            String name, String title, String tagline, String shortIntroduction, String currentRoleTitle,
            String experienceYears, String bio, String careerDirection, List<String> currentlyLearning,
            List<String> goals, String email, String location, String githubUrl, String linkedinUrl,
            String resumeUrl) {
        this.name = name;
        this.title = title;
        this.tagline = tagline;
        this.shortIntroduction = shortIntroduction;
        this.currentRoleTitle = currentRoleTitle;
        this.experienceYears = experienceYears;
        this.bio = bio;
        this.careerDirection = careerDirection;
        this.currentlyLearning = new ArrayList<>(currentlyLearning);
        this.goals = new ArrayList<>(goals);
        this.email = email;
        this.location = location;
        this.githubUrl = githubUrl;
        this.linkedinUrl = linkedinUrl;
        this.resumeUrl = resumeUrl;
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getTitle() { return title; }
    public String getTagline() { return tagline; }
    public String getShortIntroduction() { return shortIntroduction; }
    public String getCurrentRoleTitle() { return currentRoleTitle; }
    public String getExperienceYears() { return experienceYears; }
    public String getBio() { return bio; }
    public String getCareerDirection() { return careerDirection; }
    public List<String> getCurrentlyLearning() { return currentlyLearning; }
    public List<String> getGoals() { return goals; }
    public String getEmail() { return email; }
    public String getLocation() { return location; }
    public String getGithubUrl() { return githubUrl; }
    public String getLinkedinUrl() { return linkedinUrl; }
    public String getResumeUrl() { return resumeUrl; }
}
