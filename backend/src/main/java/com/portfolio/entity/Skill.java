package com.portfolio.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "skills")
public class Skill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "category_id")
    private SkillCategory category;

    private String name;
    private boolean highlight;

    @Column(name = "display_order")
    private int displayOrder;

    protected Skill() {
    }

    public Skill(SkillCategory category, String name, boolean highlight, int displayOrder) {
        this.category = category;
        this.name = name;
        this.highlight = highlight;
        this.displayOrder = displayOrder;
    }

    public Long getId() { return id; }
    public SkillCategory getCategory() { return category; }
    public String getName() { return name; }
    public boolean isHighlight() { return highlight; }
    public int getDisplayOrder() { return displayOrder; }
}
