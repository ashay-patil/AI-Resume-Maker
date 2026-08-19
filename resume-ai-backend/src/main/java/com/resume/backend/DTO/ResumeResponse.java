package com.resume.backend.DTO;

import lombok.Data;

import java.util.List;

@Data
public class ResumeResponse {

    private PersonalInformation personalInformation;
    private String summary;
    private Skills skills;
    private List<Experience> experience;
    private List<Education> education;
    private List<Certification> certifications;
    private List<Project> projects;
    private List<Achievement> achievements;
}