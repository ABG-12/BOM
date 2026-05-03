package com.forgeworks.repository;

import com.forgeworks.model.HeroBanner;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HeroBannerRepository extends JpaRepository<HeroBanner, Long> {
    List<HeroBanner> findAllByOrderBySortOrderAsc();
}
