package com.ssafy.authuser.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ssafy.authuser.entity.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Integer> {
	List<Notification> findByIsSentFalse();
}