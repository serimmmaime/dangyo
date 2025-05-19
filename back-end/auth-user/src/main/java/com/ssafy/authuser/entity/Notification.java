package com.ssafy.authuser.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name="notification")
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Notification {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer notificationId;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id")
	private User user;

	@Column
	private String message;

	@Column(nullable = false)
	private String scheduledTime;

	@Column
	private Boolean isSent;
}
