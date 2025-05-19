package com.ssafy.glucose.domain.repository;


import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ssafy.glucose.domain.entity.MealTime;

public interface MealTimeRepository extends JpaRepository<MealTime, Long> {

	Optional<MealTime> findTopByDexcomIdAndStartTimeBetweenOrderBySpikeValueDesc(
		int dexcomId, LocalDateTime start, LocalDateTime end);

}
