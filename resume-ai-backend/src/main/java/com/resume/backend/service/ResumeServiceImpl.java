package com.resume.backend.service;

import com.resume.backend.DTO.ResumeResponse;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import tools.jackson.databind.ObjectMapper;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;

@Service
public class ResumeServiceImpl implements ResumeService {

    private ChatClient chatClient;
    private ObjectMapper objectMapper;

    public  ResumeServiceImpl(ChatClient.Builder builder,ObjectMapper objectMapper){
        this.chatClient = builder.build();
        this.objectMapper = objectMapper;
    }

    @Override
    public ResumeResponse generateResumeResponse(String userResumeDescription) throws IOException {
        String promptString = this.loadPromptFromFile("resume_prompt.txt");
        String promptContent = this.putValuesToTemplate(promptString, Map.of(
                "userDescription", userResumeDescription
        ));
        Prompt prompt = new Prompt(promptContent);
        String chatClientResponse = chatClient.prompt(prompt).call().content();
        ResumeResponse resumeResponse = objectMapper.readValue(chatClientResponse, ResumeResponse.class);
        return resumeResponse;
    }

    private String loadPromptFromFile(String filename) throws IOException {
        Path path = new ClassPathResource(filename).getFile().toPath();
        return Files.readString(path);
    }

    private String putValuesToTemplate(String template, Map<String, String> values){
        for(Map.Entry<String, String> entry : values.entrySet()) {
            template = template.replace("{{" +entry.getKey()+ "}}", entry.getValue());
        }
        return template;
    }
}
