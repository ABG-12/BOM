package com.forgeworks.controller;

import com.forgeworks.model.*;
import com.forgeworks.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

    @Autowired private SiteSettingsRepository settingsRepository;
    @Autowired private CourseRepository courseRepository;
    @Autowired private ServiceItemRepository serviceRepository;
    @Autowired private GalleryItemRepository galleryRepository;
    @Autowired private TestimonialRepository testimonialRepository;
    @Autowired private ContactMessageRepository contactMessageRepository;
    @Autowired private HeroBannerRepository heroBannerRepository;
    @Autowired private CertificationRepository certificationRepository;

    @Value("${app.upload.dir}")
    private String uploadDir;

    @GetMapping("/settings")
    public SiteSettings getSettings() {
        return settingsRepository.findAll().stream().findFirst().orElseGet(() -> settingsRepository.save(new SiteSettings()));
    }

    @PutMapping("/settings")
    public SiteSettings updateSettings(@RequestBody SiteSettings incoming) {
        SiteSettings existing = settingsRepository.findAll().stream().findFirst().orElseGet(SiteSettings::new);
        existing.setBrandName(incoming.getBrandName());
        existing.setTagline(incoming.getTagline());
        existing.setPhone(incoming.getPhone());
        existing.setEmail(incoming.getEmail());
        existing.setAddress(incoming.getAddress());
        existing.setHeroTitle(incoming.getHeroTitle());
        existing.setHeroSubtitle(incoming.getHeroSubtitle());
        existing.setAboutTitle(incoming.getAboutTitle());
        existing.setAboutText(incoming.getAboutText());
        existing.setShowServices(incoming.getShowServices());
        existing.setShowCourses(incoming.getShowCourses());
        existing.setShowGallery(incoming.getShowGallery());
        existing.setShowTestimonials(incoming.getShowTestimonials());
        existing.setShowAbout(incoming.getShowAbout());
        existing.setStat1Value(incoming.getStat1Value());
        existing.setStat1Label(incoming.getStat1Label());
        existing.setStat2Value(incoming.getStat2Value());
        existing.setStat2Label(incoming.getStat2Label());
        existing.setStat3Value(incoming.getStat3Value());
        existing.setStat3Label(incoming.getStat3Label());
        existing.setStat4Value(incoming.getStat4Value());
        existing.setStat4Label(incoming.getStat4Label());
        return settingsRepository.save(existing);
    }

    @GetMapping("/courses") public Object listCourses() { return courseRepository.findAll(); }
    @PostMapping("/courses") public Course saveCourse(@RequestBody Course item) { return courseRepository.save(item); }
    @PutMapping("/courses/{id}") public Course updateCourse(@PathVariable Long id, @RequestBody Course item) {
        Course existing = courseRepository.findById(id).orElseThrow();
        existing.setCode(item.getCode());
        existing.setTitle(item.getTitle());
        existing.setDescription(item.getDescription());
        existing.setDuration(item.getDuration());
        existing.setLevel(item.getLevel());
        return courseRepository.save(existing);
    }
    @DeleteMapping("/courses/{id}") public void deleteCourse(@PathVariable Long id) { courseRepository.deleteById(id); }

    @GetMapping("/services") public Object listServices() { return serviceRepository.findAll(); }
    @PostMapping("/services") public ServiceItem saveService(@RequestBody ServiceItem item) { return serviceRepository.save(item); }
    @PutMapping("/services/{id}") public ServiceItem updateService(@PathVariable Long id, @RequestBody ServiceItem item) {
        ServiceItem existing = serviceRepository.findById(id).orElseThrow();
        existing.setTitle(item.getTitle());
        existing.setDescription(item.getDescription());
        return serviceRepository.save(existing);
    }
    @DeleteMapping("/services/{id}") public void deleteService(@PathVariable Long id) { serviceRepository.deleteById(id); }

    @GetMapping("/gallery") public Object listGallery() { return galleryRepository.findAllByOrderBySortOrderAsc(); }
    @PostMapping("/gallery") public GalleryItem saveGallery(@RequestBody GalleryItem item) { return galleryRepository.save(item); }
    @PutMapping("/gallery/{id}") public GalleryItem updateGallery(@PathVariable Long id, @RequestBody GalleryItem item) {
        GalleryItem existing = galleryRepository.findById(id).orElseThrow();
        existing.setTitle(item.getTitle());
        existing.setImageUrl(item.getImageUrl());
        existing.setCategory(item.getCategory());
        existing.setDescription(item.getDescription());
        existing.setCourseId(item.getCourseId());
        existing.setSortOrder(item.getSortOrder());
        return galleryRepository.save(existing);
    }
    @DeleteMapping("/gallery/{id}") public void deleteGallery(@PathVariable Long id) { galleryRepository.deleteById(id); }

    @GetMapping("/testimonials") public Object listTestimonials() { return testimonialRepository.findAll(); }
    @PostMapping("/testimonials") public Testimonial saveTestimonial(@RequestBody Testimonial item) { return testimonialRepository.save(item); }
    @PutMapping("/testimonials/{id}") public Testimonial updateTestimonial(@PathVariable Long id, @RequestBody Testimonial item) {
        Testimonial existing = testimonialRepository.findById(id).orElseThrow();
        existing.setName(item.getName());
        existing.setCompany(item.getCompany());
        existing.setQuote(item.getQuote());
        return testimonialRepository.save(existing);
    }
    @DeleteMapping("/testimonials/{id}") public void deleteTestimonial(@PathVariable Long id) { testimonialRepository.deleteById(id); }

    @GetMapping("/messages") public Object listMessages() { return contactMessageRepository.findAll(); }

    @GetMapping("/banners") public Object listBanners() { return heroBannerRepository.findAllByOrderBySortOrderAsc(); }
    @PostMapping("/banners") public HeroBanner saveBanner(@RequestBody HeroBanner item) { return heroBannerRepository.save(item); }
    @PutMapping("/banners/{id}") public HeroBanner updateBanner(@PathVariable Long id, @RequestBody HeroBanner item) {
        HeroBanner existing = heroBannerRepository.findById(id).orElseThrow();
        existing.setImageUrl(item.getImageUrl());
        existing.setTag(item.getTag());
        existing.setTitle(item.getTitle());
        existing.setSubtitle(item.getSubtitle());
        existing.setCtaLabel(item.getCtaLabel());
        existing.setCtaLink(item.getCtaLink());
        existing.setCta2Label(item.getCta2Label());
        existing.setCta2Link(item.getCta2Link());
        existing.setSortOrder(item.getSortOrder());
        return heroBannerRepository.save(existing);
    }
    @DeleteMapping("/banners/{id}") public void deleteBanner(@PathVariable Long id) { heroBannerRepository.deleteById(id); }

    @GetMapping("/certifications") public Object listCertifications() { return certificationRepository.findAllByOrderBySortOrderAsc(); }
    @PostMapping("/certifications") public Certification saveCertification(@RequestBody Certification item) { return certificationRepository.save(item); }
    @PutMapping("/certifications/{id}") public Certification updateCertification(@PathVariable Long id, @RequestBody Certification item) {
        Certification existing = certificationRepository.findById(id).orElseThrow();
        existing.setName(item.getName());
        existing.setDescription(item.getDescription());
        existing.setImageUrl(item.getImageUrl());
        existing.setIssuingBody(item.getIssuingBody());
        existing.setType(item.getType());
        existing.setCourseId(item.getCourseId());
        existing.setSortOrder(item.getSortOrder());
        return certificationRepository.save(existing);
    }
    @DeleteMapping("/certifications/{id}") public void deleteCertification(@PathVariable Long id) { certificationRepository.deleteById(id); }

    @PostMapping(value = "/upload", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> upload(@RequestParam("file") MultipartFile file) throws IOException {
        Files.createDirectories(Paths.get(uploadDir));
        String filename = System.currentTimeMillis() + "-" + file.getOriginalFilename().replaceAll("\s+", "-");
        Path target = Paths.get(uploadDir).resolve(filename);
        Files.copy(file.getInputStream(), target, StandardCopyOption.REPLACE_EXISTING);
        return ResponseEntity.ok(Map.of("url", "/uploads/" + filename));
    }
}
