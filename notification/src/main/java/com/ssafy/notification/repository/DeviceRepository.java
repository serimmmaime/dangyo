package com.ssafy.notification.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ssafy.notification.entity.Device;

public interface DeviceRepository extends JpaRepository<Device, Integer> {
	List<Device> findAllByUserId(int userId);
	boolean existsByDeviceTokenAndUserId(String deviceToken, int userId);
}
