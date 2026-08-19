package com.resume.backend.service;

import com.resume.backend.DTO.ResumeResponse;

import java.io.IOException;

public interface ResumeService {
    ResumeResponse generateResumeResponse(String userResumeDescription) throws IOException;
}
