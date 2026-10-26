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
@Table(name = "experiences")
public class Experience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String company;
    private String position;
    private String period;
    private String location;

    @JdbcTypeCode(SqlTypes.JSON)
    private List<String> responsibilities = new ArrayList<>();

    @JdbcTypeCode(SqlTypes.JSON)
    private List<String> technologies = new ArrayList<>();

    @Column(name = "display_order")
    private int displayOrder;

    protected Experience() {
    }

    public Experience(String company, String position, String period, String location,
                      List<String> responsibilities, List<String> technologies, int displayOrder) {
        update(company, position, period, location, responsibilities, technologies);
        this.displayOrder = displayOrder;
    }

    public void update(String company, String position, String period, String location,
                       List<String> responsibilities, List<String> technologies) {
        this.company = company;
        this.position = position;
        this.period = period;
        this.location = location;
        this.responsibilities = new ArrayList<>(responsibilities);
        this.technologies = new ArrayList<>(technologies);
    }

    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }

    public Long getId() { return id; }
    public String getCompany() { return company; }
    public String getPosition() { return position; }
    public String getPeriod() { return period; }
    public String getLocation() { return location; }
    public List<String> getResponsibilities() { return responsibilities; }
    public List<String> getTechnologies() { return technologies; }
    public int getDisplayOrder() { return displayOrder; }
}
