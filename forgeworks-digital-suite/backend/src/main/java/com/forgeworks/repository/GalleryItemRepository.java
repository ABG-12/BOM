package com.forgeworks.repository;

import com.forgeworks.model.GalleryItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface GalleryItemRepository extends JpaRepository<GalleryItem, Long> {
    List<GalleryItem> findByCategory(String category);
    List<GalleryItem> findByCourseId(Long courseId);
    List<GalleryItem> findAllByOrderBySortOrderAsc();
    List<GalleryItem> findByCategoryOrderBySortOrderAsc(String category);

    @Query("SELECT DISTINCT g.category FROM GalleryItem g WHERE g.category IS NOT NULL ORDER BY g.category")
    List<String> findDistinctCategories();
}
