package com.ssafy.dangyo.bff.domain.user.dto;

import lombok.Data;

@Data
public class UserInfoResponse {
    private Integer userId;
    private Float height;
    private Boolean gender;
    private String birthdate;  // yyyy-MM-dd
}
