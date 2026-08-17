package com.resume.backend.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.prompt.Prompt;

import java.io.Console;
import java.io.IOException;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class ResumeServiceImplTest {

    @Mock
    ChatClient.Builder builder;

    @Mock
    ChatClient chatClient;

    @Mock
    ChatClient.ChatClientRequestSpec chatClientRequestSpec;

    @Mock
    ChatClient.CallResponseSpec callResponseSpec;

    private ResumeService resumeService;

    @BeforeEach
    void setup() {
        when(builder.build()).thenReturn(chatClient);
        resumeService = new ResumeServiceImpl(builder);
        when(chatClient.prompt(any(Prompt.class))).thenReturn(chatClientRequestSpec);
        when(chatClientRequestSpec.call()).thenReturn(callResponseSpec);
        when(callResponseSpec.content()).thenReturn("AI Response");
    }


    @Test
    public void generateResumeResponseTest() {
        String resp = null;
        try {
            resp = resumeService.generateResumeResponse("I am Ashay");
        } catch (IOException e) {
            System.out.println(e);
        }
        assertNotNull(resp);
    }
}