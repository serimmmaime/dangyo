package com.ssafy.authuser.service;

import java.util.Arrays;
import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.ssafy.authuser.entity.User;
import com.ssafy.authuser.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectResponse;

@Service
@RequiredArgsConstructor
public class ImageServiceImpl implements ImageService {
	private final S3Client s3Client;
	private final UserRepository userRepository;
	private final List<String> allowedExtensions = Arrays.asList("jpg", "png", "gif", "jpeg","webp");

	@Value("${aws.s3.bucket}")
	private String bucket;

	@Value("${aws.s3.region}")
	private String region;

	@Transactional
	public void saveImage(int userId, MultipartFile file) {
		String s3Key = "profile/" + generateUniqueFilename(file);
		User user = userRepository.findById(userId)
			.orElseThrow(RuntimeException::new);

		try{
			PutObjectRequest putObjectRequest = PutObjectRequest.builder()
				.bucket(bucket)
				.key(s3Key)
				.build();
			PutObjectResponse putObjectResponse = s3Client.putObject(putObjectRequest, RequestBody.fromBytes(file.getBytes()));
		} catch (Exception e) {
			throw new RuntimeException("S3 upload failed", e);
		}

		User updatedUser = user.toBuilder()
			.profile("https://" + bucket + ".s3." + region + ".amazonaws.com/" + s3Key)
			.build();

		userRepository.save(updatedUser);
	}

	private String generateUniqueFilename(MultipartFile multipartFile) {
		String originalFilename = multipartFile.getOriginalFilename();
		assert originalFilename != null;
		String fileExtension = validateFileExtension(originalFilename);
		return UUID.randomUUID() + "." + fileExtension;
	}

	private String validateFileExtension(String originalFilename) {
		String fileExtension = originalFilename.substring(originalFilename.lastIndexOf(".") + 1).toLowerCase();
		if (!allowedExtensions.contains(fileExtension)) {
			throw new RuntimeException();
		}
		return fileExtension;
	}
}
