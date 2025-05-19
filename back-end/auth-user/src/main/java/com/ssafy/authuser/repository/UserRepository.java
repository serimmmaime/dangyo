package com.ssafy.authuser.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ssafy.authuser.entity.User;

public interface UserRepository extends JpaRepository<User, Integer> {

}
