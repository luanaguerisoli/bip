package com.makerlab.backend.controller;

import com.makerlab.backend.model.Project;
import com.makerlab.backend.model.ProjectUpdate;
import com.makerlab.backend.repository.ProjectRepository;
import com.makerlab.backend.repository.ProjectUpdateRepository;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/projects")
@CrossOrigin(origins = "*")
public class ProjectController {

    private final ProjectRepository projectRepository;
    private final ProjectUpdateRepository projectUpdateRepository;

    public ProjectController(ProjectRepository projectRepository,
                             ProjectUpdateRepository projectUpdateRepository) {
        this.projectRepository = projectRepository;
        this.projectUpdateRepository = projectUpdateRepository;
    }

    @GetMapping
    public List<Project> getProjects() {
        return projectRepository.findAll();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Project createProject(@RequestBody Project project) {
        return projectRepository.save(project);
    }

    @GetMapping("/{id}")
    public Project getProject(@PathVariable Long id) {
        return projectRepository.findById(id)
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found"));
    }

    @GetMapping("/{id}/updates")
    public List<ProjectUpdate> getUpdates(@PathVariable Long id) {
        verifyProjectExists(id);
        return projectUpdateRepository.findAllByProjectIdOrderByCreatedAtAsc(id);
    }

    @PostMapping("/{id}/updates")
    @ResponseStatus(HttpStatus.CREATED)
    public ProjectUpdate addUpdate(@PathVariable Long id, @RequestBody ProjectUpdate update) {
        verifyProjectExists(id);
        update.setProjectId(id);
        return projectUpdateRepository.save(update);
    }

    private void verifyProjectExists(Long id) {
        if (!projectRepository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Project not found");
        }
    }
}
