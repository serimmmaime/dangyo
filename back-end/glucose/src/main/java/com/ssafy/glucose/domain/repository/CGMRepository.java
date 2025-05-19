package com.ssafy.glucose.domain.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;

import com.ssafy.glucose.domain.entity.CGM;

public interface CGMRepository extends JpaRepository<CGM, Long> {

	Optional<CGM> findByUserId(int userId);

	Optional<CGM> findByDexcomId(int dexcomId);

	@Modifying
	@Query("UPDATE CGM c SET c.accessToken = :accessToken, c.refreshToken = :refreshToken, c.issuedAt = :issuedAt, c.expiresIn = :expiresIn WHERE c.dexcomId = :dexcomId")
	void updateTokens(int dexcomId, String accessToken, String refreshToken, java.time.LocalDateTime issuedAt, java.time.LocalDateTime expiresIn);
}
