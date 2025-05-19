package com.ssafy.authuser.controller;

import com.ssafy.authuser.dto.UserInfoResponse;
import com.ssafy.authuser.entity.User;
import com.ssafy.authuser.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/authuser")
@RequiredArgsConstructor
public class UserGoalController {

    private final UserRepository userRepository;

    @GetMapping("/goals")
    public UserInfoResponse getUserGoalInfo(@RequestHeader("X-User-Id") Integer userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return UserInfoResponse.builder()
                .userId(user.getId())
                .height(user.getHeight())
                .gender(user.getGender())
                .birthdate(user.getBirthdate())
                .build();
    }
}
