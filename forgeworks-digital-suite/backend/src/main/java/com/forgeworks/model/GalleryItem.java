package com.forgeworks.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;

@Entity
public class GalleryItem extends BaseEntity {
    private String title;
    private String imageUrl;
    private String category;

    @Column(columnDefinition = "TEXT")
    private String description;

    private Long courseId;
    private Integer sortOrder;

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public Integer getSortOrder() { return sortOrder; }
    public void setSortOrder(Integer sortOrder) { this.sortOrder = sortOrder; }
}
