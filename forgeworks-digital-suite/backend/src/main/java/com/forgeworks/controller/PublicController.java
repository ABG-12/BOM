package com.forgeworks.controller;

import com.forgeworks.model.ContactMessage;
import com.forgeworks.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/public")
public class PublicController {

    @Autowired private SiteSettingsRepository settingsRepository;
    @Autowired private CourseRepository courseRepository;
    @Autowired private ServiceItemRepository serviceRepository;
    @Autowired private GalleryItemRepository galleryRepository;
    @Autowired private TestimonialRepository testimonialRepository;
    @Autowired private ContactMessageRepository contactMessageRepository;
    @Autowired private HeroBannerRepository heroBannerRepository;
    @Autowired private CertificationRepository certificationRepository;

    @GetMapping("/settings")
    public Object settings() {
        return settingsRepository.findAll().stream().findFirst().orElse(null);
    }

    @GetMapping("/courses")
    public Object courses() { return courseRepository.findAll(); }

    @GetMapping("/courses/{id}")
    public Object courseById(@PathVariable Long id) { return courseRepository.findById(id).orElse(null); }

    @GetMapping("/services")
    public Object services() { return serviceRepository.findAll(); }

    @GetMapping("/gallery")
    public Object gallery(@RequestParam(required = false) String category) {
        if (category != null && !category.isBlank()) {
            return galleryRepository.findByCategoryOrderBySortOrderAsc(category);
        }
        return galleryRepository.findAllByOrderBySortOrderAsc();
    }

    @GetMapping("/gallery/categories")
    public Object galleryCategories() { return galleryRepository.findDistinctCategories(); }

    @GetMapping("/gallery/course/{courseId}")
    public Object galleryByCourse(@PathVariable Long courseId) { return galleryRepository.findByCourseId(courseId); }

    @GetMapping("/testimonials")
    public Object testimonials() { return testimonialRepository.findAll(); }

    @GetMapping("/banners")
    public Object banners() { return heroBannerRepository.findAllByOrderBySortOrderAsc(); }

    @GetMapping("/certifications")
    public Object certifications() { return certificationRepository.findAllByOrderBySortOrderAsc(); }

    @GetMapping("/certifications/company")
    public Object companyCertifications() { return certificationRepository.findByTypeOrderBySortOrderAsc("COMPANY"); }

    @GetMapping("/certifications/course/{courseId}")
    public Object courseCertifications(@PathVariable Long courseId) { return certificationRepository.findByCourseIdOrderBySortOrderAsc(courseId); }

    @PostMapping("/contact")
    public ContactMessage submit(@RequestBody ContactMessage message) {
        return contactMessageRepository.save(message);
    }
}
