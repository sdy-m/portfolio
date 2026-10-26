package com.portfolio.entity;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OrderBy;
import jakarta.persistence.Table;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "skill_categories")
public class SkillCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;

    @Column(name = "display_order")
    private int displayOrder;

    @OneToMany(mappedBy = "category", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("displayOrder ASC")
    private List<Skill> skills = new ArrayList<>();

    protected SkillCategory() {
    }

    public SkillCategory(String name, String description, int displayOrder) {
        this.name = name;
        this.description = description;
        this.displayOrder = displayOrder;
    }

    public void update(String name, String description) {
        this.name = name;
        this.description = description;
    }

    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }

    /** Replaces the category's skills; display order follows the order of the supplied entries. */
    public void replaceSkills(List<SkillEntry> entries) {
        skills.clear();
        for (int i = 0; i < entries.size(); i++) {
            SkillEntry entry = entries.get(i);
            skills.add(new Skill(this, entry.name(), entry.highlight(), i));
        }
    }

    public record SkillEntry(String name, boolean highlight) {
    }

    public Long getId() { return id; }
    public String getName() { return name; }
    public String getDescription() { return description; }
    public int getDisplayOrder() { return displayOrder; }
    public List<Skill> getSkills() { return skills; }
}
