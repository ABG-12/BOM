package com.forgeworks.config;

import com.forgeworks.model.*;
import com.forgeworks.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seed(UserRepository userRepository,
                           SiteSettingsRepository settingsRepository,
                           CourseRepository courseRepository,
                           ServiceItemRepository serviceRepository,
                           GalleryItemRepository galleryRepository,
                           TestimonialRepository testimonialRepository,
                           HeroBannerRepository heroBannerRepository,
                           CertificationRepository certificationRepository,
                           PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.findByUsername("admin").isEmpty()) {
                User user = new User();
                user.setUsername("admin");
                user.setPassword(passwordEncoder.encode("Admin@123"));
                user.setRole("ADMIN");
                userRepository.save(user);
            }

            if (settingsRepository.count() == 0) {
                SiteSettings s = new SiteSettings();
                s.setBrandName("BRIGHT OFFSHORE & MARINE PTE LTD");
                s.setTagline("Offshore Marine Services, Training & Engineering");
                s.setPhone("+65 8123 0504");
                s.setEmail("sales@brightoffshore.com");
                s.setAddress("No.3 Soon Lee Street, #01-21 Pioneer Junction, Singapore 627606");
                s.setHeroTitle("Build skills. Deliver projects. Grow with confidence.");
                s.setHeroSubtitle("A modern website for industrial training, offshore services and workforce upskilling.");
                s.setAboutTitle("Singapore's Trusted Offshore & Marine Partner");
                s.setAboutText("Bright Offshore & Marine Pte Ltd (BOM) is a Singapore-based company with over 16 years of proven expertise in offshore marine services, welding qualifications, industrial training, and engineering solutions. We serve leading shipyards, offshore platforms, and industrial facilities across Southeast Asia. Our comprehensive capabilities span WPS/PQR development, welder qualification testing, NDT services, and certified training programs \u2014 all backed by bizSAFE Star, ISO 9001:2015, and multiple classification society approvals including ABS, DNV, LR, and NK. We are committed to delivering quality workmanship with an uncompromising focus on safety, compliance, and workforce development.");
                s.setShowServices(true);
                s.setShowCourses(true);
                s.setShowGallery(true);
                s.setShowTestimonials(true);
                s.setShowAbout(true);
                s.setStat1Value("16+");
                s.setStat1Label("Years Experience");
                s.setStat2Value("5000+");
                s.setStat2Label("Students Trained");
                s.setStat3Value("98%");
                s.setStat3Label("Pass Rate");
                s.setStat4Value("200+");
                s.setStat4Label("Projects Completed");
                settingsRepository.save(s);
            }

            if (serviceRepository.count() == 0) {
                String[][] services = {
                        {"Construction Engineering Support", "Commercial, industrial and residential engineering support delivered with safety and schedule discipline."},
                        {"Workforce Upskilling", "Practical training pathways to improve workforce capability and compliance."},
                        {"Testing & Certification Prep", "Structured coaching and training support to help learners prepare confidently."}
                };
                for (String[] row : services) {
                    ServiceItem item = new ServiceItem();
                    item.setTitle(row[0]);
                    item.setDescription(row[1]);
                    serviceRepository.save(item);
                }
            }

            if (courseRepository.count() == 0) {
                String[][] courses = {
                        {"SMAW-3G", "ARC Welding (SMAW) 3G/4G/6G", "[\"Hands-on arc welding training covering 3G, 4G and 6G positions\",\"Practical guidance on SMAW techniques with various joint configurations\",\"Covers carbon steel, stainless steel and low-alloy materials\",\"Includes welding procedure specification (WPS) familiarization\"]", "2 - 5 days", "Beginner to Advanced"},
                        {"FCAW-4G", "MIG Welding (FCAW) 3G/4G", "[\"Industry-oriented MIG/FCAW program for workforce upskilling\",\"Training on flux-cored and gas-shielded FCAW processes\",\"Covers flat, horizontal, vertical and overhead positions\",\"Prepares candidates for welder qualification testing\"]", "2 - 4 days", "Intermediate"},
                        {"GTAW-6G", "TIG Welding (GTAW) 6G", "[\"Advanced pipe welding training for 6G certification\",\"High-purity TIG welding on stainless steel and exotic alloys\",\"Covers root pass, fill and cap techniques for pipe joints\",\"Designed for experienced welders seeking advanced qualification\"]", "3 - 6 days", "Advanced"}
                };
                for (String[] row : courses) {
                    Course c = new Course();
                    c.setCode(row[0]);
                    c.setTitle(row[1]);
                    c.setDescription(row[2]);
                    c.setDuration(row[3]);
                    c.setLevel(row[4]);
                    courseRepository.save(c);
                }
            }

            if (galleryRepository.count() == 0) {
                // category, title, description, imageUrl, courseId (null = general)
                Object[][] galleryItems = {
                        {"Training", "SMAW Welding Workshop", "Students practicing arc welding techniques in 3G position", "https://placehold.co/600x420?text=SMAW+Workshop", 1L, 1},
                        {"Training", "FCAW Practical Session", "MIG welding training with industry-grade equipment", "https://placehold.co/600x420?text=FCAW+Session", 2L, 2},
                        {"Training", "TIG Pipe Welding", "Advanced 6G pipe welding certification training", "https://placehold.co/600x420?text=TIG+Pipe", 3L, 3},
                        {"Training", "Safety Briefing", "Pre-training safety induction and PPE demonstration", "https://placehold.co/600x420?text=Safety+Briefing", null, 4},
                        {"Projects", "Offshore Platform Repair", "Structural steel repair work on offshore installation", "https://placehold.co/600x420?text=Offshore+Repair", null, 5},
                        {"Projects", "Marine Vessel Fabrication", "Hull section fabrication for marine vessel", "https://placehold.co/600x420?text=Vessel+Fab", null, 6},
                        {"Projects", "Pipeline Welding", "Cross-country pipeline welding project", "https://placehold.co/600x420?text=Pipeline", null, 7},
                        {"Facilities", "Training Workshop Floor", "Fully equipped welding bays with modern equipment", "https://placehold.co/600x420?text=Workshop+Floor", null, 8},
                        {"Facilities", "Theory Classroom", "Air-conditioned classroom for theory modules", "https://placehold.co/600x420?text=Classroom", null, 9},
                        {"Facilities", "Testing Laboratory", "NDT and welding inspection testing area", "https://placehold.co/600x420?text=Testing+Lab", null, 10},
                        {"Certifications", "bizSAFE Star Award", "bizSAFE Star certification ceremony", "https://placehold.co/600x420?text=bizSAFE+Star", null, 11},
                        {"Certifications", "Welder Qualification Test", "Student passing welder qualification test", "https://placehold.co/600x420?text=Qualification", null, 12},
                };
                for (Object[] row : galleryItems) {
                    GalleryItem g = new GalleryItem();
                    g.setCategory((String) row[0]);
                    g.setTitle((String) row[1]);
                    g.setDescription((String) row[2]);
                    g.setImageUrl((String) row[3]);
                    g.setCourseId((Long) row[4]);
                    g.setSortOrder((Integer) row[5]);
                    galleryRepository.save(g);
                }
            }

            if (testimonialRepository.count() == 0) {
                String[][] rows = {
                        {"Rahul Menon", "Maritime Contractor", "Professional guidance, clear process and strong training outcomes."},
                        {"M. Hossain", "Industrial Fabrication Team", "The team helped our workers upskill quickly with practical sessions."},
                        {"Shan Kumar", "Site Operations", "Reliable service and a much better digital experience than typical training sites."}
                };
                for (String[] row : rows) {
                    Testimonial t = new Testimonial();
                    t.setName(row[0]);
                    t.setCompany(row[1]);
                    t.setQuote(row[2]);
                    testimonialRepository.save(t);
                }
            }
            if (heroBannerRepository.count() == 0) {
                String[][] banners = {
                        {"https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920", "Excellence in Every Weld", "Building Tomorrow's Infrastructure", "From offshore platforms to urban skylines — delivering world-class welding and fabrication services.", "Our Services", "#services", "Get a Quote", "#contact"},
                        {"https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1920", "Certified Training Programs", "Shape Your Career in Welding", "Industry-recognized certification courses designed to launch and advance your welding career.", "View Courses", "#courses", "Enroll Now", "#contact"},
                        {"https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=1920", "Marine & Offshore Solutions", "Trusted Maritime Partner", "Comprehensive offshore marine services with an uncompromising commitment to safety.", "Learn More", "#about", "Contact Us", "#contact"},
                        {"https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=1920", "Quality Assurance", "Precision Engineering", "Advanced testing, inspection and quality control for critical industrial applications.", "Our Gallery", "#gallery", "Get Started", "#contact"}
                };
                for (int i = 0; i < banners.length; i++) {
                    HeroBanner b = new HeroBanner();
                    b.setImageUrl(banners[i][0]);
                    b.setTag(banners[i][1]);
                    b.setTitle(banners[i][2]);
                    b.setSubtitle(banners[i][3]);
                    b.setCtaLabel(banners[i][4]);
                    b.setCtaLink(banners[i][5]);
                    b.setCta2Label(banners[i][6]);
                    b.setCta2Link(banners[i][7]);
                    b.setSortOrder(i + 1);
                    heroBannerRepository.save(b);
                }
            }

            if (certificationRepository.count() == 0) {
                // Company-level certifications
                Object[][] companyCerts = {
                        {"bizSAFE Star", "Highest level of workplace safety and health certification under Singapore's bizSAFE programme.", "https://placehold.co/400x300?text=bizSAFE+Star", "Workplace Safety & Health Council", "COMPANY", null, 1},
                        {"ISO 9001:2015", "Quality Management System certification ensuring consistent delivery of services meeting customer requirements.", "https://placehold.co/400x300?text=ISO+9001", "International Organization for Standardization", "COMPANY", null, 2},
                        {"SS 506 Part 1", "Singapore Standard for Occupational Safety and Health Management System.", "https://placehold.co/400x300?text=SS+506", "Enterprise Singapore", "COMPANY", null, 3},
                        {"MOM Licensed", "Licensed by Ministry of Manpower for training and workforce development activities.", "https://placehold.co/400x300?text=MOM+Licensed", "Ministry of Manpower, Singapore", "COMPANY", null, 4},
                        {"ABS Approved", "American Bureau of Shipping approved facility for marine welding qualifications.", "https://placehold.co/400x300?text=ABS+Approved", "American Bureau of Shipping", "COMPANY", null, 5},
                };
                // Course-level certifications (linked to courses by ID)
                Object[][] courseCerts = {
                        {"AWS D1.1 Structural Welding", "Qualification under American Welding Society structural welding code.", "https://placehold.co/400x300?text=AWS+D1.1", "American Welding Society", "COURSE", 1L, 6},
                        {"ASME Section IX", "Welder qualification per ASME Boiler and Pressure Vessel Code.", "https://placehold.co/400x300?text=ASME+IX", "American Society of Mechanical Engineers", "COURSE", 1L, 7},
                        {"AWS D1.1 FCAW", "Flux-Cored Arc Welding qualification under AWS structural code.", "https://placehold.co/400x300?text=AWS+FCAW", "American Welding Society", "COURSE", 2L, 8},
                        {"EN ISO 9606-1", "European standard for approval testing of welders for fusion welding of steels.", "https://placehold.co/400x300?text=EN+ISO+9606", "European Committee for Standardization", "COURSE", 2L, 9},
                        {"ASME Section IX - TIG", "TIG welder qualification per ASME Boiler and Pressure Vessel Code for pipe welding.", "https://placehold.co/400x300?text=ASME+TIG", "American Society of Mechanical Engineers", "COURSE", 3L, 10},
                        {"API 1104", "Pipeline welding qualification per American Petroleum Institute standard.", "https://placehold.co/400x300?text=API+1104", "American Petroleum Institute", "COURSE", 3L, 11},
                };

                for (Object[] row : companyCerts) {
                    Certification c = new Certification();
                    c.setName((String) row[0]);
                    c.setDescription((String) row[1]);
                    c.setImageUrl((String) row[2]);
                    c.setIssuingBody((String) row[3]);
                    c.setType((String) row[4]);
                    c.setCourseId((Long) row[5]);
                    c.setSortOrder((Integer) row[6]);
                    certificationRepository.save(c);
                }
                for (Object[] row : courseCerts) {
                    Certification c = new Certification();
                    c.setName((String) row[0]);
                    c.setDescription((String) row[1]);
                    c.setImageUrl((String) row[2]);
                    c.setIssuingBody((String) row[3]);
                    c.setType((String) row[4]);
                    c.setCourseId((Long) row[5]);
                    c.setSortOrder((Integer) row[6]);
                    certificationRepository.save(c);
                }
            }
        };
    }
}
