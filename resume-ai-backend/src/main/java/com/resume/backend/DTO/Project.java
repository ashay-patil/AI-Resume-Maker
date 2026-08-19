package com.resume.backend.DTO;

import lombok.Data;

import java.util.List;

@Data
public class Project {

    private String title;
    private String description;
    private List<String> technologiesUsed;
    private String githubLink;
}
