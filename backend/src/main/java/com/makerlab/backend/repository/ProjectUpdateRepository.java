package com.makerlab.backend.repository;

import com.makerlab.backend.model.ProjectUpdate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectUpdateRepository extends JpaRepository<ProjectUpdate, Long> {
    List<ProjectUpdate> findAllByProjectIdOrderByCreatedAtAsc(Long projectId);
}
