package com.ssafy.dangyo.bff.global.util;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.Period;

public class UserGoalUtil {

    public static int calculateAge(String birthdateStr) {
        LocalDate birthDate = LocalDate.parse(birthdateStr, DateTimeFormatter.ofPattern("yyyy-MM-dd"));
        LocalDate today = LocalDate.now();
        return Period.between(birthDate, today).getYears() -
                (today.getMonthValue() < birthDate.getMonthValue() ||
                        (today.getMonthValue() == birthDate.getMonthValue() && today.getDayOfMonth() < birthDate.getDayOfMonth()) ? 1 : 0);
    }

    public static float calculateStandardWeight(float heightCm, boolean gender) {
        float heightM = heightCm / 100f;
        return (float) Math.pow(heightM, 2) * (gender ? 22 : 21);
    }

    public static float calculateGoalCalories(float stdWeight) {
        return stdWeight * 30;
    }
}
