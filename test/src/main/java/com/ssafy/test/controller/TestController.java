package com.ssafy.test.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@CrossOrigin(origins = "http://localhost:8000")
@RestController
@RequestMapping("/test")
public class TestController {
	@GetMapping()
	public String test(@RequestHeader("X-User-Id") int userId) {
		return "Test" + userId;
	}

	// @GetMapping()
	// public String test() {
	// 	return "Test";
	// }

	@GetMapping("/hello")
	public String hello() {
		return "Hello";
	}
}
