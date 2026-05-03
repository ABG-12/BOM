package com.forgeworks.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;

@Entity
public class Testimonial extends BaseEntity {
    private String name;
    private String company;
    @Column(columnDefinition = "TEXT")
    private String quote;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }
    public String getQuote() { return quote; }
    public void setQuote(String quote) { this.quote = quote; }
}
