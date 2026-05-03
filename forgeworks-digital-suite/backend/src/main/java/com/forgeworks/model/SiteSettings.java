package com.forgeworks.model;

import jakarta.persistence.Entity;

@Entity
public class SiteSettings extends BaseEntity {
    private String brandName;
    private String tagline;
    private String phone;
    private String email;
    private String address;
    private String heroTitle;
    private String heroSubtitle;
    private String aboutTitle;
    @jakarta.persistence.Column(columnDefinition = "TEXT")
    private String aboutText;

    private Boolean showServices = true;
    private Boolean showCourses = true;
    private Boolean showGallery = true;
    private Boolean showTestimonials = true;
    private Boolean showAbout = true;

    private String stat1Value;
    private String stat1Label;
    private String stat2Value;
    private String stat2Label;
    private String stat3Value;
    private String stat3Label;
    private String stat4Value;
    private String stat4Label;

    public String getBrandName() { return brandName; }
    public void setBrandName(String brandName) { this.brandName = brandName; }
    public String getTagline() { return tagline; }
    public void setTagline(String tagline) { this.tagline = tagline; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public String getHeroTitle() { return heroTitle; }
    public void setHeroTitle(String heroTitle) { this.heroTitle = heroTitle; }
    public String getHeroSubtitle() { return heroSubtitle; }
    public void setHeroSubtitle(String heroSubtitle) { this.heroSubtitle = heroSubtitle; }
    public String getAboutTitle() { return aboutTitle; }
    public void setAboutTitle(String aboutTitle) { this.aboutTitle = aboutTitle; }
    public String getAboutText() { return aboutText; }
    public void setAboutText(String aboutText) { this.aboutText = aboutText; }

    public Boolean getShowServices() { return showServices != null ? showServices : true; }
    public void setShowServices(Boolean showServices) { this.showServices = showServices; }
    public Boolean getShowCourses() { return showCourses != null ? showCourses : true; }
    public void setShowCourses(Boolean showCourses) { this.showCourses = showCourses; }
    public Boolean getShowGallery() { return showGallery != null ? showGallery : true; }
    public void setShowGallery(Boolean showGallery) { this.showGallery = showGallery; }
    public Boolean getShowTestimonials() { return showTestimonials != null ? showTestimonials : true; }
    public void setShowTestimonials(Boolean showTestimonials) { this.showTestimonials = showTestimonials; }
    public Boolean getShowAbout() { return showAbout != null ? showAbout : true; }
    public void setShowAbout(Boolean showAbout) { this.showAbout = showAbout; }

    public String getStat1Value() { return stat1Value; }
    public void setStat1Value(String stat1Value) { this.stat1Value = stat1Value; }
    public String getStat1Label() { return stat1Label; }
    public void setStat1Label(String stat1Label) { this.stat1Label = stat1Label; }
    public String getStat2Value() { return stat2Value; }
    public void setStat2Value(String stat2Value) { this.stat2Value = stat2Value; }
    public String getStat2Label() { return stat2Label; }
    public void setStat2Label(String stat2Label) { this.stat2Label = stat2Label; }
    public String getStat3Value() { return stat3Value; }
    public void setStat3Value(String stat3Value) { this.stat3Value = stat3Value; }
    public String getStat3Label() { return stat3Label; }
    public void setStat3Label(String stat3Label) { this.stat3Label = stat3Label; }
    public String getStat4Value() { return stat4Value; }
    public void setStat4Value(String stat4Value) { this.stat4Value = stat4Value; }
    public String getStat4Label() { return stat4Label; }
    public void setStat4Label(String stat4Label) { this.stat4Label = stat4Label; }
}
