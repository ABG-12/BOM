package com.forgeworks.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;

@Entity
public class HeroBanner extends BaseEntity {
    private String imageUrl;
    private String tag;
    private String title;
    @Column(columnDefinition = "TEXT")
    private String subtitle;
    private String ctaLabel;
    private String ctaLink;
    private String cta2Label;
    private String cta2Link;
    private Integer sortOrder;

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    public String getTag() { return tag; }
    public void setTag(String tag) { this.tag = tag; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getSubtitle() { return subtitle; }
    public void setSubtitle(String subtitle) { this.subtitle = subtitle; }
    public String getCtaLabel() { return ctaLabel; }
    public void setCtaLabel(String ctaLabel) { this.ctaLabel = ctaLabel; }
    public String getCtaLink() { return ctaLink; }
    public void setCtaLink(String ctaLink) { this.ctaLink = ctaLink; }
    public String getCta2Label() { return cta2Label; }
    public void setCta2Label(String cta2Label) { this.cta2Label = cta2Label; }
    public String getCta2Link() { return cta2Link; }
    public void setCta2Link(String cta2Link) { this.cta2Link = cta2Link; }
    public Integer getSortOrder() { return sortOrder; }
    public void setSortOrder(Integer sortOrder) { this.sortOrder = sortOrder; }
}
