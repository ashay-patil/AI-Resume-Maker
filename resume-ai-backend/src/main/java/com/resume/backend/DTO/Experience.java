package com.resume.backend.DTO;

import lombok.Data;

@Data
public class Experience {

    private String jobTitle;
    private String company;
    private String location;
    private String duration;
    private String responsibility;
}