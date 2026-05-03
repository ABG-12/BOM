package com.forgeworks.repository;

import com.forgeworks.model.Certification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CertificationRepository extends JpaRepository<Certification, Long> {
    List<Certification> findByTypeOrderBySortOrderAsc(String type);
    List<Certification> findByCourseIdOrderBySortOrderAsc(Long courseId);
    List<Certification> findAllByOrderBySortOrderAsc();
}
