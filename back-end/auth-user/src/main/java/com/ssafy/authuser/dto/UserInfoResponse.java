package com.ssafy.authuser.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserInfoResponse {
    private Integer userId;
    private Float height;
    private Boolean gender;
    private String birthdate; // "yyyy-MM-dd"
}
