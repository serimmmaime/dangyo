package com.ssafy.authuser.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.ssafy.authuser.entity.AuthSocial;

public interface AuthSocialRepository extends JpaRepository<AuthSocial, Integer> {
	@Query("""
    select a
    from AuthSocial a
    join fetch a.user u
    where a.socialAccount = :socialAccount
      and a.socialType    = :socialType
    """)
	Optional<AuthSocial> findBySocialAccountAndSocialType(String socialAccount, String socialType);

	boolean existsBySocialAccountAndSocialType(String socialAccount, String socialType);
}