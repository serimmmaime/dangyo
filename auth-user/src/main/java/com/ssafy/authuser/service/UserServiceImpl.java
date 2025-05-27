package com.ssafy.authuser.service;

import org.springframework.stereotype.Service;

import com.ssafy.authuser.dto.InfoDto;
import com.ssafy.authuser.entity.User;
import com.ssafy.authuser.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
	private final UserRepository userRepository;

	@Override
	public InfoDto.Response findByUserId(int userId) {
		User user = userRepository.findById(userId).orElse(null);
		if (user == null) {
			return null;
		}

		InfoDto.Response result = InfoDto.Response.builder()
			.name(user.getName())
			.nickname(user.getNickname())
			.gender(user.getGender())
			.birthdate(user.getBirthdate())
			.height(user.getHeight())
			.weight(user.getWeight())
			.diabetes(user.getDiabetes())
			.build();

		return result;
	}

	@Override
	public InfoDto.Response updateUserInfo(int userId, InfoDto.Request requestDto) {
		User user = userRepository.findById(userId).orElse(null);
		if (user == null) {
			return null;
		}

		String updatedNickname = user.getNickname();
		float updatedHeight = user.getHeight();
		float updatedWeight = user.getWeight();
		String updatedDiabetes = user.getDiabetes();

		if (requestDto.nickname() != null && !requestDto.nickname().isEmpty()){
			updatedNickname = requestDto.nickname();
		}

		if (requestDto.height() != 0) {
			updatedHeight = requestDto.height();
		}

		if (requestDto.weight() != 0) {
			updatedWeight = requestDto.weight();
		}

		if (requestDto.diabetes() != null && !requestDto.diabetes().isEmpty()) {
			updatedDiabetes = requestDto.diabetes();
		}

		User updatedUser = user.toBuilder()
			.nickname(updatedNickname)
			.height(updatedHeight)
			.weight(updatedWeight)
			.diabetes(updatedDiabetes)
			.build();
		userRepository.save(updatedUser);

		InfoDto.Response result = InfoDto.Response.builder()
			.name(updatedUser.getName())
			.nickname(updatedUser.getNickname())
			.gender(updatedUser.getGender())
			.birthdate(updatedUser.getBirthdate())
			.height(updatedUser.getHeight())
			.weight(updatedUser.getWeight())
			.diabetes(updatedUser.getDiabetes())
			.build();
		return result;
	}
}
