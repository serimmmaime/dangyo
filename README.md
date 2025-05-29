# 당요 <img src="./resources/cat_fairy.svg" width="50" height="50" style="vertical-align: middle;" />

> 혈당 분석과 식단 기록을 통해 당뇨 환자의 건강 관리를 돕는 서비스

---

## 📌 프로젝트 소개

**당요**는 당뇨 환자의 건강 관리를 돕기 위해
**CGM(연속혈당측정기)을 통한 혈당 분석 및 AI 기반 식단 기록** 서비스를 제공하는 헬스케어 애플리케이션입니다.

## ✨ 주요 기능

1. **혈당 데이터 수집 및 분석**

   - Dexcom G7(CGM) API를 활용하여 사용자의 CGM에서 실시간 혈당 정보를 수집하고, 혈당 데이터를 분석한 혈당 리포트(AGP 보고서)를 제공합니다. AGP 보고서란 연속혈당측정기를 사용하면서 일정 기간 이상 축적한 혈당 데이터를 기반으로 혈당통계, 범위 내 시간, AGP 등 다양한 지표를 통해 혈당 상태를 보여주는 보고서로, 당뇨병 외래 진료 시 참고 자료로 사용됩니다.
   - AGP 보고서에서 제공하는 정보는 다음과 같습니다.

   (1) CGM 착용 시간 : 사용자가 CGM을 착용한 기간을 나타냅니다.
   (2) CGM 활성 시간 : 사용자가 착용한 CGM의 활성도를 나타냅니다.
   (3) 예상당화혈색소 : 혈당관리지표(GMI)라고 하기도 하며, CGM으로부터 얻은 혈당 데이터를 통해 예상한 당화혈색소 값을 의미합니다. 당화혈색소란 적혈구 속 헤모글로빈(혈색소)과 혈중 포도당이 결합한 형태를 의미합니다. 당화혈색소의 정상 범위는 4~5.7%입니다. GMI가 당화혈색소보다 지속적으로 낮게 나오면 저혈당 여부를 확인해야 하고, 지속적으로로 높게 나오면 당화혈색소 목표치를 좀 더 낮춰야 합니다.
   (4) 평균 혈당 : CGM을 착용했던 기간 동안의 혈당 데이터 평균을 의미합니다.
   (5) CV(변동계수) : CV는 혈당 변동성을 나타냅니다. 36% 이하로 유지하도록 권장되고 있으며, 36%를 초과하면 혈당 변동이 커서 저혈당 발생 위험이 높음을 의미하기 때문에 저혈당 발생 위험이 높은 환자를 식별할 수 있는 지표입니다.
   (6) 범위 내 시간 : 목표하는 혈당 범위에 머물렀던 시간을 비율(%)로 나타내는 지표입니다. 예컨대 목표 혈당 범위가 80~180mg/dL일 때 80mg/dL 이하, 180mg/dL 이상으로 벗어난 적이 얼만큼 있었는지를 보여주며, 혈당이 얼만큼 안정적인 값을 유지하고 있는지를 나타냅니다.
   (7) AGP(외래 혈당 프로필) : 24시간 시간대별 혈당 추이 그래프를 나타냅니다.
   (8) 일일 혈당 프로필 : CGM 착용 기간 동안의 요일 별 혈당 그래프를 나타냅니다.

2. **AI 기반 식단 기록 및 분석**

   - 사용자가 촬영한 식단 사진을 AI로 분석하여 음식의 텍스트를 도출하고, 해당 음식에 대한 칼로리, 탄수화물, 단백질, 지방, 당 정보를 제공합니다. 또한 식단 리포트를 제공하여 식단 기록과 혈당 스파이크 음식에 대한 그래프, AI 한줄평 등을 제공합니다.

3. **마이페이지**
   - 프로필 사진, 닉네임, 신체 정보, 당뇨병 진단 유형 설정
   - 기기 연결 : CGM 등록
   - 혈당 스파이크 : 혈당 스파이크 음식 모아보기
   - 목표 설정 : 혈당 및 식단 목표 설정
   - 리포트 목록 : 혈당 및 식단 리포트 모아보기

## 시스템 아키텍처

<p align="center">
  <img src="./resources/architecture.svg" alt="Architecture Diagram" width="600"/>
</p>

---

## ⚙️ 기술 스택

| 분야               | 기술                                                           |
| ------------------ | -------------------------------------------------------------- |
| **Frontend**       | React Native, Typescript, TailwindCSS, TanStack Query, Zustand |
| **Backend**        | Java 21, Spring Boot 3.4.4, JPA                                |
| **Database**       | MySQL, Redis                                                   |
| **Infrastructure** | AWS(EC2, S3, EKS), Docker, Kubernetes                          |
| **AI**             | OpenAI API                                                     |

---

## 요구사항 명세서

<p align="center">
  <img src="./resources/SRS.png" alt="Requirement Statement" width="600"/>
</p>

## API 명세서

<p align="center">
  <img src="./resources/API.png" alt="API Statement" width="600"/>
</p>

## Figma

<p align="center">
  <img src="./resources/figma_1.svg" alt="Figma Design 1" width="600"/>
  <img src="./resources/figma_2.svg" alt="Figma Design 2" width="600"/>
</p>

---

## ERD

<p align="center">
  <img src="./resources/erd.png" alt="ERD Diagram" width="600"/>
</p>

---

## 🙋 팀원 소개

| 이름   | 역할         | 담당                                 |
| ------ | ------------ | ------------------------------------ |
| 강현지 | PM, Frontend | 일정관리/혈당/로그인/마이페이지 |
| 이주호 | Frontend     | 메인페이지/식단                      |
| 김범준 | Backend      | 혈당/리포트                          |
| 예세림 | Backend      | 식단                                 |
| 하정수 | Backend      | MSA 설계/로그인                 |
| 이하나 | Infra        | 쿠버네티스                           |

<br>

## 화면 구성

### 1. 카카오 로그인

<br>

### 2. 메인 페이지

<img src="./resources/main.gif" alt="메인 페이지" width="400" />

<br>

### 3. 혈당 리포트

<img src="./resources/glucose_report.gif" alt="혈당 리포트" width="400" />

<br>

### 4. 식단 등록

-카메라로 촬영하여 등록
<img src="./resources/meal_registration_camera.gif" alt="식단 등록 - 카메라" width="400" />

<br>

-앨범에서 이미지를 등록
<img src="./resources/meal_registration_gallery.gif" alt="식단 등록 - 앨범" width="400" />

<br>

### 5. 식단 리포트

<img src="./resources/meal_report.gif" alt="식단 리포트" width="400" />

<br>

### 6. 마이페이지

<img src="./resources/mypage.gif" alt="마이페이지" width="400" />
