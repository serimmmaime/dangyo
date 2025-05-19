package com.ssafy.authuser.service;

import org.springframework.web.multipart.MultipartFile;

public interface ImageService {
	void saveImage(int userId, MultipartFile file);
}
