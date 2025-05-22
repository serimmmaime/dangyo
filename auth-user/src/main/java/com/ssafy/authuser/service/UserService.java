package com.ssafy.authuser.service;

import com.ssafy.authuser.dto.InfoDto;
import com.ssafy.authuser.entity.User;

public interface UserService {
	InfoDto.Response findByUserId(int userId);
	InfoDto.Response updateUserInfo(int userId, InfoDto.Request requestDto);
}
