package com.resume.backend.controller;

import com.resume.backend.DTO.ResumeResponse;
import com.resume.backend.service.ResumeService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ResumeController.class)
class ResumeControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private ResumeService resumeService;

    @Test
    void generateResume_shouldReturnResumeResponse() throws Exception {

        String userDescription =
                "I am a Java developer with Spring Boot experience";

        ResumeResponse expectedResponse = new ResumeResponse();

        expectedResponse.setSummary(
                "Java developer with Spring Boot experience"
        );

        when(resumeService.generateResumeResponse(userDescription))
                .thenReturn(expectedResponse);

        mockMvc.perform(
                        post("/resume")
                                .contentType(MediaType.TEXT_PLAIN)
                                .content(userDescription)
                )
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_JSON))
                .andExpect(content().json("""
                    {
                        "summary": "Java developer with Spring Boot experience"
                    }
                    """));

        verify(resumeService)
                .generateResumeResponse(userDescription);
    }
}