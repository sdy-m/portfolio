package com.portfolio.repository;

import com.portfolio.entity.Experience;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface ExperienceRepository extends JpaRepository<Experience, Long> {

    List<Experience> findAllByOrderByDisplayOrderAsc();

    @Query("select coalesce(max(e.displayOrder), 0) from Experience e")
    int findMaxDisplayOrder();
}
