package com.ssafy.dangyo.report.domain.glucose.common.exception;

import com.ssafy.dangyo.report.domain.glucose.common.error.ErrorCode;

public class TemplateException extends BusinessException {
	public TemplateException(ErrorCode errorCode) {
		super(errorCode);
	}
}