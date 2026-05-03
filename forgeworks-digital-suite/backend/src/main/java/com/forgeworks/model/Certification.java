package com.forgeworks.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;

@Entity
public class Certification extends BaseEntity {
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    private String imageUrl;
    private String issuingBody;
    private String type; // COMPANY or COURSE

    private Long courseId; // null means company-level certification
    private Integer sortOrder;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getIssuingBody() { return issuingBody; }
    public void setIssuingBody(String issuingBody) { this.issuingBody = issuingBody; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public Integer getSortOrder() { return sortOrder; }
    public void setSortOrder(Integer sortOrder) { this.sortOrder = sortOrder; }
}
