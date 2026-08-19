package com.resume.backend.DTO;

import lombok.Data;

import java.util.List;

@Data
public class Skills {
    List<String> programmingLanguages;
    List<String> development;
    List<String> databaseAndCloud;
    List<String> otherSkills;
}
