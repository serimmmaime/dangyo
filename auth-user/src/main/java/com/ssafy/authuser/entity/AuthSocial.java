package com.ssafy.authuser.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name="auth_social")
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuthSocial {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Integer authSocialId;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id")
	private User user;

	@Column
	private String socialAccount;

	@Column
	private String socialType;
}
