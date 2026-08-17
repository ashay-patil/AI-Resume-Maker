package com.resume.backend.controller;

import com.resume.backend.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.io.IOException;

@RestController
@RequestMapping("/resume")
public class ResumeController {

    @Autowired
    private ResumeService resumeService;

    @GetMapping
    public String generateResumeResponse() throws IOException {
        return resumeService.generateResumeResponse("I am a Java Developer. Use suitable properties for resume fields");
    }

}
