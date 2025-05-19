package com.ssafy.dangyo.bff.global.s3;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import java.util.Base64;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class S3Uploader {

    private final S3Client s3Client;

    @Value("${cloud.aws.s3.bucket}")
    private String bucket;

    public List<String> uploadBase64Images(List<String> base64Images) {
        return base64Images.stream()
                .map(this::uploadBase64Image)
                .collect(Collectors.toList());
    }

    public String uploadBase64Image(String base64) {
        try {
            byte[] imageBytes = Base64.getDecoder().decode(base64);
            String fileName = "meals/" + UUID.randomUUID() + ".png";

            PutObjectRequest request = PutObjectRequest.builder()
                    .bucket(bucket)
                    .key(fileName)
                    .contentType("image/png")
                    .build();

            s3Client.putObject(request, RequestBody.fromBytes(imageBytes));

            return "https://" + bucket + ".s3.amazonaws.com/" + fileName;

        } catch (Exception e) {
            throw new RuntimeException("S3 업로드 실패", e);
        }
    }
}
