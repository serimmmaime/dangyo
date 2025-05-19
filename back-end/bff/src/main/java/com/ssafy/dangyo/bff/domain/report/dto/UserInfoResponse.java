package com.ssafy.dangyo.bff.domain.report.dto;


import lombok.Data;

@Data
public class UserInfoResponse {
    private Boolean gender;      // true = 남, false = 여
    private String birthDate;    // "yyyy-MM-dd"
    private Float weight;
}
