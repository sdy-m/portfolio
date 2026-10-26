package com.portfolio.repository;

import com.portfolio.entity.SkillCategory;
import java.util.List;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface SkillCategoryRepository extends JpaRepository<SkillCategory, Long> {

    @EntityGraph(attributePaths = "skills")
    List<SkillCategory> findAllByOrderByDisplayOrderAsc();

    boolean existsByName(String name);

    boolean existsByNameAndIdNot(String name, Long id);

    @Query("select coalesce(max(c.displayOrder), 0) from SkillCategory c")
    int findMaxDisplayOrder();
}
