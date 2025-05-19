package com.ssafy.glucose.domain.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.ssafy.glucose.domain.entity.Glucose;

public interface GlucoseRepository extends JpaRepository<Glucose, Long> {

	List<Glucose> findByCgm_DexcomIdAndRecordedAtBetween(int dexcomId, LocalDateTime start, LocalDateTime end);

	List<Glucose> findByCgm_DexcomId(int dexcomId);

	@Query("SELECT g.recordedAt FROM Glucose g WHERE g.cgm.dexcomId = :dexcomId AND g.recordedAt BETWEEN :start AND :end")
	List<LocalDateTime> findTimesByDexcomIdAndTimeRange(
		@Param("dexcomId") int dexcomId,
		@Param("start") LocalDateTime start,
		@Param("end") LocalDateTime end
	);
}
