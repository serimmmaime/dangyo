package com.ssafy.glucose.common.exception;

import com.ssafy.glucose.common.error.ErrorCode;

public class TemplateException extends BusinessException {
	public TemplateException(ErrorCode errorCode) {
		super(errorCode);
	}
}