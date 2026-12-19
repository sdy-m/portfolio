package com.portfolio.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.JoinTable;
import jakarta.persistence.OrderColumn;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Entity
@Table(name = "projects")
public class Project {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String slug;
    private String title;
    private String subtitle;

    @Column(name = "short_description")
    private String shortDescription;

    private boolean featured;
    private String overview;

    @Column(name = "architecture_summary")
    private String architectureSummary;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "architecture_layers")
    private List<ArchitectureLayer> architectureLayers = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "main_features")
    private List<String> mainFeatures = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "technical_challenges")
    private List<TechnicalChallenge> technicalChallenges = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "technical_decisions")
    private List<String> technicalDecisions = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "lessons_learned")
    private List<String> lessonsLearned = new ArrayList<>();

    @Column(name = "github_url")
    private String githubUrl;

    @Column(name = "live_url")
    private String liveUrl;

    @Column(name = "docs_url")
    private String docsUrl;

    @Column(name = "display_order")
    private int displayOrder;

    @ManyToMany
    @JoinTable(
            name = "project_technologies",
            joinColumns = @JoinColumn(name = "project_id"),
            inverseJoinColumns = @JoinColumn(name = "technology_id"))
    @OrderColumn(name = "display_order")
    private List<Technology> technologies = new ArrayList<>();

    protected Project() {
    }

    public Project(String slug, int displayOrder) {
        this.slug = slug;
        this.displayOrder = displayOrder;
    }

    public void update(
            String slug, String title, String subtitle, String shortDescription, boolean featured,
            String overview, String architectureSummary, List<ArchitectureLayer> architectureLayers,
            List<String> mainFeatures, List<TechnicalChallenge> technicalChallenges,
            List<String> technicalDecisions, List<String> lessonsLearned, String githubUrl, String liveUrl,
            String docsUrl, List<Technology> technologies) {
        this.slug = slug;
        this.title = title;
        this.subtitle = subtitle;
        this.shortDescription = shortDescription;
        this.featured = featured;
        this.overview = overview;
        this.architectureSummary = architectureSummary;
        this.architectureLayers = new ArrayList<>(architectureLayers);
        this.mainFeatures = new ArrayList<>(mainFeatures);
        this.technicalChallenges = new ArrayList<>(technicalChallenges);
        this.technicalDecisions = new ArrayList<>(technicalDecisions);
        this.lessonsLearned = new ArrayList<>(lessonsLearned);
        this.githubUrl = githubUrl;
        this.liveUrl = liveUrl;
        this.docsUrl = docsUrl;
        this.technologies.clear();
        this.technologies.addAll(technologies);
    }

    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }

    public Long getId() { return id; }
    public String getSlug() { return slug; }
    public String getTitle() { return title; }
    public String getSubtitle() { return subtitle; }
    public String getShortDescription() { return shortDescription; }
    public boolean isFeatured() { return featured; }
    public String getOverview() { return overview; }
    public String getArchitectureSummary() { return architectureSummary; }
    public List<ArchitectureLayer> getArchitectureLayers() { return architectureLayers; }
    public List<String> getMainFeatures() { return mainFeatures; }
    public List<TechnicalChallenge> getTechnicalChallenges() { return technicalChallenges; }
    public List<String> getTechnicalDecisions() { return technicalDecisions; }
    public List<String> getLessonsLearned() { return lessonsLearned; }
    public String getGithubUrl() { return githubUrl; }
    public String getLiveUrl() { return liveUrl; }
    public String getDocsUrl() { return docsUrl; }
    public int getDisplayOrder() { return displayOrder; }
    public List<Technology> getTechnologies() { return technologies; }
}
