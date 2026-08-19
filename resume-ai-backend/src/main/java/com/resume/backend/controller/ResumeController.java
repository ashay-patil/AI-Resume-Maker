package com.resume.backend.controller;

import com.resume.backend.DTO.ResumeResponse;
import com.resume.backend.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;

@RestController
@RequestMapping("/resume")
public class ResumeController {

    @Autowired
    private ResumeService resumeService;

    @PostMapping
    public ResumeResponse generateResumeResponse(@RequestBody String userDescription) throws IOException {
        return resumeService.generateResumeResponse(userDescription);
    }
}