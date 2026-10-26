package com.portfolio.repository;

import com.portfolio.entity.Technology;
import java.util.Collection;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TechnologyRepository extends JpaRepository<Technology, Long> {

    List<Technology> findByNameIn(Collection<String> names);
}
