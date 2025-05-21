package com.ssafy.authuser.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name="user")
@Getter
@Builder(toBuilder = true)
@NoArgsConstructor
@AllArgsConstructor
public class User {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name="user_id")
	private int id;

	@Column
	private String email;

	@Column
	private String name;

	@Column
	private String nickname;

	@Column
	private String profile;

	@Column
	private Boolean gender;

	@Column
	private String birthdate;

	@Column
	private Float height;

	@Column
	private Float weight;

	@Column(nullable = false)
	private String createdAt;

	@Column
	private String socialInfo;

	@Column
	private String diabetes;
}
