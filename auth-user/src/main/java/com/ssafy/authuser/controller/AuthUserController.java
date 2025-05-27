package com.ssafy.authuser.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.ssafy.authuser.dto.InfoDto;
import com.ssafy.authuser.dto.MobileDto;
import com.ssafy.authuser.dto.SocialSignupDto;
import com.ssafy.authuser.security.AuthService;
import com.ssafy.authuser.service.ImageService;
import com.ssafy.authuser.service.UserService;

import lombok.RequiredArgsConstructor;

// @CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/v1/authuser")
@RequiredArgsConstructor
public class AuthUserController {
	private final AuthService authService;
	private final UserService userService;
	private final ImageService imageService;


	@PatchMapping("/signup")
	public ResponseEntity<SocialSignupDto.Response> Signup(@RequestHeader("X-User-Id") int userId, @RequestBody SocialSignupDto.Request requestDto) {
		SocialSignupDto.Response result = authService.signup(userId, requestDto);
		return ResponseEntity.ok(result);
	}

	@GetMapping("/info")
 	public ResponseEntity<InfoDto.Response> findUserInfo(@RequestHeader("X-User-Id") int userId) {
		InfoDto.Response result = userService.findByUserId(userId);
		return ResponseEntity.ok(result);
	}

	@PatchMapping("/info")
	public ResponseEntity<InfoDto.Response> updateUserInfo(@RequestHeader("X-User-Id") int userId, @RequestBody InfoDto.Request requestDto) {
		InfoDto.Response result = userService.updateUserInfo(userId, requestDto);
		return ResponseEntity.ok(result);
	}

	@PatchMapping("/profile")
	public ResponseEntity<?> updateProfile(@RequestHeader("X-User-Id") int userId, @RequestBody MultipartFile file) {
		imageService.saveImage(userId, file);
		return ResponseEntity.ok().build();
	}

	@PostMapping("/login/kakao")
	public ResponseEntity<MobileDto.Response> kakaoLogin(
		@RequestBody MobileDto.Request request
	) {
		String jwt = authService.loginWithKakao(request.kakaoAccessToken());
		return ResponseEntity.ok(new MobileDto.Response(jwt));
	}
}
