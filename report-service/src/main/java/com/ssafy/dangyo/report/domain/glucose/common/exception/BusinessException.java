package com.ssafy.dangyo.report.domain.glucose.common.exception;

import com.ssafy.dangyo.report.domain.glucose.common.error.ErrorCode;

import lombok.Getter;

@Getter
public class BusinessException extends RuntimeException {
	private final ErrorCode errorCode;

	public BusinessException(ErrorCode errorCode){
		super(errorCode.getMessage());
		this.errorCode = errorCode;
	}
}

