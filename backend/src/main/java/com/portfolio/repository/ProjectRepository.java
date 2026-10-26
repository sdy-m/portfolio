package com.portfolio.repository;

import com.portfolio.entity.Project;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface ProjectRepository extends JpaRepository<Project, Long> {

    @EntityGraph(attributePaths = "technologies")
    List<Project> findAllByOrderByDisplayOrderAsc();

    @EntityGraph(attributePaths = "technologies")
    Optional<Project> findBySlug(String slug);

    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, Long id);

    @Query("select coalesce(max(p.displayOrder), 0) from Project p")
    int findMaxDisplayOrder();
}
