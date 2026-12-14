"use strict";

const fallbackEquipment = [
  {"id":"CAM-2024-001","assetNo":"CAM-2024-001","name":"카메라 · Canon","category":"카메라","symbol":"CAM","stock":0,"total":1,"description":"카메라 · Canon · 관리번호 CAM-2024-001","location":"309호","deposit":"없음","maxDays":3,"color":"#e8edf1","components":["카메라 파우치","충전선","배터리 2개","어댑터"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"CAM-2024-002","assetNo":"CAM-2024-002","name":"카메라 · Canon","category":"카메라","symbol":"CAM","stock":1,"total":1,"description":"카메라 · Canon · 관리번호 CAM-2024-002","location":"309호","deposit":"없음","maxDays":3,"color":"#e8edf1","components":["카메라 파우치","충전선","배터리 2개","어댑터"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"CAM-2025-003","assetNo":"CAM-2025-003","name":"카메라 · Canon","category":"카메라","symbol":"CAM","stock":0,"total":1,"description":"카메라 · Canon · 관리번호 CAM-2025-003","location":"309호","deposit":"없음","maxDays":3,"color":"#e8edf1","components":["카메라 파우치","충전선","배터리 2개","어댑터"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"CAM-2025-004","assetNo":"CAM-2025-004","name":"카메라 · Canon","category":"카메라","symbol":"CAM","stock":0,"total":1,"description":"카메라 · Canon · 관리번호 CAM-2025-004","location":"309호","deposit":"없음","maxDays":3,"color":"#e8edf1","components":["카메라 파우치","충전선","배터리 2개","어댑터"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"CAM-2026-005","assetNo":"CAM-2026-005","name":"카메라 · Canon","category":"카메라","symbol":"CAM","stock":0,"total":1,"description":"카메라 · Canon · 관리번호 CAM-2026-005","location":"309호","deposit":"없음","maxDays":3,"color":"#e8edf1","components":["카메라 파우치","충전선","배터리 2개","어댑터"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2025-001","assetNo":"BIM-2025-001","name":"빔프로젝터 · samsung · 2700안시 SP-G91","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · samsung · 2700안시 SP-G91 · 관리번호 BIM-2025-001","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-002","assetNo":"BIM-2026-002","name":"빔프로젝터 · samsung · 2700안시 SP-G91","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · samsung · 2700안시 SP-G91 · 관리번호 BIM-2026-002","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-003","assetNo":"BIM-2026-003","name":"빔프로젝터 · samsung · 2700안시 SP-G91","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · samsung · 2700안시 SP-G91 · 관리번호 BIM-2026-003","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-004","assetNo":"BIM-2026-004","name":"빔프로젝터 · samsung · 2700안시 SP-G91","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · samsung · 2700안시 SP-G91 · 관리번호 BIM-2026-004","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-005","assetNo":"BIM-2026-005","name":"빔프로젝터 · samsung · 2700안시 SP-G91","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · samsung · 2700안시 SP-G91 · 관리번호 BIM-2026-005","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-006","assetNo":"BIM-2026-006","name":"빔프로젝터 · samsung · 2700안시 SP-G91","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · samsung · 2700안시 SP-G91 · 관리번호 BIM-2026-006","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-007","assetNo":"BIM-2026-007","name":"빔프로젝터 · samsung · 2700안시 SP-G91","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · samsung · 2700안시 SP-G91 · 관리번호 BIM-2026-007","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-008","assetNo":"BIM-2026-008","name":"빔프로젝터 · samsung · 2700안시 SP-G91","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · samsung · 2700안시 SP-G91 · 관리번호 BIM-2026-008","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-009","assetNo":"BIM-2026-009","name":"빔프로젝터 · panasonic · 7000안시","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · panasonic · 7000안시 · 관리번호 BIM-2026-009","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-010","assetNo":"BIM-2026-010","name":"빔프로젝터 · DLP (미니) · 500안시","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · DLP (미니) · 500안시 · 관리번호 BIM-2026-010","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-011","assetNo":"BIM-2026-011","name":"빔프로젝터 · DLP (미니) · 500안시","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · DLP (미니) · 500안시 · 관리번호 BIM-2026-011","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-012","assetNo":"BIM-2026-012","name":"빔프로젝터 · DLP (미니) · 500안시","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · DLP (미니) · 500안시 · 관리번호 BIM-2026-012","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-013","assetNo":"BIM-2026-013","name":"빔프로젝터 · LC-XL200K · 6000안시","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · LC-XL200K · 6000안시 · 관리번호 BIM-2026-013","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-014","assetNo":"BIM-2026-014","name":"빔프로젝터 · Epson · 1000안시","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · Epson · 1000안시 · 관리번호 BIM-2026-014","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BIM-2026-015","assetNo":"BIM-2026-015","name":"빔프로젝터 · Epson · 1000안시","category":"빔프로젝터","symbol":"PROJ","stock":1,"total":1,"description":"빔프로젝터 · Epson · 1000안시 · 관리번호 BIM-2026-015","location":"309호","deposit":"없음","maxDays":2,"color":"#e7f1f5","components":["빔프로젝트 박스","빔 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-001","assetNo":"TV-2025-001","name":"TV 모니터 · samsung · 32인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 32인치 · 관리번호 TV-2025-001","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-002","assetNo":"TV-2025-002","name":"TV 모니터 · samsung · 32인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 32인치 · 관리번호 TV-2025-002","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-003","assetNo":"TV-2025-003","name":"TV 모니터 · samsung · 32인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 32인치 · 관리번호 TV-2025-003","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-004","assetNo":"TV-2025-004","name":"TV 모니터 · samsung · 32인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 32인치 · 관리번호 TV-2025-004","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-005","assetNo":"TV-2025-005","name":"TV 모니터 · samsung · 32인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 32인치 · 관리번호 TV-2025-005","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-006","assetNo":"TV-2025-006","name":"TV 모니터 · samsung · 32인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 32인치 · 관리번호 TV-2025-006","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-007","assetNo":"TV-2025-007","name":"TV 모니터 · samsung · 42인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 42인치 · 관리번호 TV-2025-007","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-008","assetNo":"TV-2025-008","name":"TV 모니터 · samsung · 55인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 55인치 · 관리번호 TV-2025-008","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-009","assetNo":"TV-2025-009","name":"TV 모니터 · samsung · 55인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 55인치 · 관리번호 TV-2025-009","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-010","assetNo":"TV-2025-010","name":"TV 모니터 · samsung · 55인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 55인치 · 관리번호 TV-2025-010","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-011","assetNo":"TV-2025-011","name":"TV 모니터 · samsung · 65인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 65인치 · 관리번호 TV-2025-011","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-012","assetNo":"TV-2025-012","name":"TV 모니터 · samsung · 72인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 72인치 · 관리번호 TV-2025-012","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-013","assetNo":"TV-2025-013","name":"TV 모니터 · samsung · 72인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 72인치 · 관리번호 TV-2025-013","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"TV-2025-014","assetNo":"TV-2025-014","name":"TV 모니터 · samsung · 72인치","category":"TV 모니터","symbol":"TV","stock":1,"total":1,"description":"TV 모니터 · samsung · 72인치 · 관리번호 TV-2025-014","location":"309호","deposit":"없음","maxDays":3,"color":"#e9eef2","components":["TV 박스","TV 본체","연결 코드 선"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2024-001","assetNo":"DIVX-2024-001","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2024-001","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2024-002","assetNo":"DIVX-2024-002","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2024-002","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2024-003","assetNo":"DIVX-2024-003","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2024-003","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2024-004","assetNo":"DIVX-2024-004","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2024-004","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2025-005","assetNo":"DIVX-2025-005","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2025-005","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2025-006","assetNo":"DIVX-2025-006","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2025-006","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2025-007","assetNo":"DIVX-2025-007","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2025-007","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2025-008","assetNo":"DIVX-2025-008","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2025-008","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2025-009","assetNo":"DIVX-2025-009","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2025-009","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2025-010","assetNo":"DIVX-2025-010","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2025-010","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2025-011","assetNo":"DIVX-2025-011","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2025-011","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2025-012","assetNo":"DIVX-2025-012","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2025-012","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2025-013","assetNo":"DIVX-2025-013","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2025-013","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"DIVX-2025-014","assetNo":"DIVX-2025-014","name":"디빅스","category":"디빅스","symbol":"TV","stock":1,"total":1,"description":"디빅스 · 관리번호 DIVX-2025-014","location":"309호","deposit":"없음","maxDays":3,"color":"#f0ece9","components":["디빅스 박스","디빅스 본체","리모컨"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-001","assetNo":"BRK-2024-001","name":"브라켓 · 소형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 소형 · 관리번호 BRK-2024-001","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-002","assetNo":"BRK-2024-002","name":"브라켓 · 소형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 소형 · 관리번호 BRK-2024-002","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-003","assetNo":"BRK-2024-003","name":"브라켓 · 소형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 소형 · 관리번호 BRK-2024-003","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-004","assetNo":"BRK-2024-004","name":"브라켓 · 소형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 소형 · 관리번호 BRK-2024-004","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-005","assetNo":"BRK-2024-005","name":"브라켓 · 소형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 소형 · 관리번호 BRK-2024-005","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-006","assetNo":"BRK-2024-006","name":"브라켓 · 소형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 소형 · 관리번호 BRK-2024-006","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-007","assetNo":"BRK-2024-007","name":"브라켓 · 소형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 소형 · 관리번호 BRK-2024-007","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-008","assetNo":"BRK-2024-008","name":"브라켓 · 소형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 소형 · 관리번호 BRK-2024-008","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-009","assetNo":"BRK-2024-009","name":"브라켓 · 중형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 중형 · 관리번호 BRK-2024-009","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-010","assetNo":"BRK-2024-010","name":"브라켓 · 중형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 중형 · 관리번호 BRK-2024-010","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-011","assetNo":"BRK-2024-011","name":"브라켓 · 중형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 중형 · 관리번호 BRK-2024-011","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-012","assetNo":"BRK-2024-012","name":"브라켓 · 중형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 중형 · 관리번호 BRK-2024-012","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2024-013","assetNo":"BRK-2024-013","name":"브라켓 · 중형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · 중형 · 관리번호 BRK-2024-013","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2025-014","assetNo":"BRK-2025-014","name":"브라켓 · samsung · 대형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · samsung · 대형 · 관리번호 BRK-2025-014","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2025-015","assetNo":"BRK-2025-015","name":"브라켓 · samsung · 대형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · samsung · 대형 · 관리번호 BRK-2025-015","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2025-016","assetNo":"BRK-2025-016","name":"브라켓 · samsung · 대형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · samsung · 대형 · 관리번호 BRK-2025-016","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2025-017","assetNo":"BRK-2025-017","name":"브라켓 · samsung · 대형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · samsung · 대형 · 관리번호 BRK-2025-017","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2025-018","assetNo":"BRK-2025-018","name":"브라켓 · samsung · 대형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · samsung · 대형 · 관리번호 BRK-2025-018","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"BRK-2025-019","assetNo":"BRK-2025-019","name":"브라켓 · samsung · 대형","category":"브라켓","symbol":"BRKT","stock":1,"total":1,"description":"브라켓 · samsung · 대형 · 관리번호 BRK-2025-019","location":"309호","deposit":"없음","maxDays":2,"color":"#f3eee7","components":["브라켓 박스","브라켓"],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"HDMI-2024-001","assetNo":"HDMI-2024-001","name":"HDMI 선","category":"HDMI 선","symbol":"HDMI","stock":1,"total":1,"description":"HDMI 선 · 관리번호 HDMI-2024-001","location":"309호","deposit":"없음","maxDays":5,"color":"#e7f0ec","components":[],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"HDMI-2024-002","assetNo":"HDMI-2024-002","name":"HDMI 선","category":"HDMI 선","symbol":"HDMI","stock":1,"total":1,"description":"HDMI 선 · 관리번호 HDMI-2024-002","location":"309호","deposit":"없음","maxDays":5,"color":"#e7f0ec","components":[],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"HDMI-2024-003","assetNo":"HDMI-2024-003","name":"HDMI 선","category":"HDMI 선","symbol":"HDMI","stock":1,"total":1,"description":"HDMI 선 · 관리번호 HDMI-2024-003","location":"309호","deposit":"없음","maxDays":5,"color":"#e7f0ec","components":[],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"HDMI-2024-004","assetNo":"HDMI-2024-004","name":"HDMI 선","category":"HDMI 선","symbol":"HDMI","stock":1,"total":1,"description":"HDMI 선 · 관리번호 HDMI-2024-004","location":"309호","deposit":"없음","maxDays":5,"color":"#e7f0ec","components":[],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."},
  {"id":"HDMI-2024-005","assetNo":"HDMI-2024-005","name":"HDMI 선","category":"HDMI 선","symbol":"HDMI","stock":1,"total":1,"description":"HDMI 선 · 관리번호 HDMI-2024-005","location":"309호","deposit":"없음","maxDays":5,"color":"#e7f0ec","components":[],"caution":"사용 후 구성품을 확인하고 보관 장소에 반납해주세요."}
];

let equipment = fallbackEquipment;
equipment = equipment.map((item) => ({ ...item, maxDays: 14 }));
let categories = ["전체", ...new Set(equipment.map((item) => item.category))];
const storageKeys = { cart: "borrowbom-cart-v1", applications: "borrowbom-applications-v1", holidays: "borrowbom-holidays-v1", operatorEquipment: "borrowbom-operator-equipment-v1", accounts: "borrowbom-accounts-v1", extensions: "borrowbom-extension-requests-v1", equipmentReviews: "borrowbom-equipment-reviews-v1" };
const persistedOperatorEquipment = readStorage(storageKeys.operatorEquipment, []);
if (persistedOperatorEquipment.length) {
  equipment = equipment.concat(persistedOperatorEquipment);
  categories = ["전체", ...new Set(equipment.map((item) => item.category))];
}
const studentProfileKey = "borrowbom-student-profile-v1";
const languageKey = "borrowbom-language-v1";
const themeKey = "borrowbom-theme-v1";
const equipmentViewKey = "borrowbom-equipment-view-v1";
const operatorEmail = "nammnamm030@ewhain.net";
const operatorName = "조아현";
const operatorStudentNumber = "262MZG03";
const translations = {
  ko: { brand: "이화여자대학교 조형예술대학 장비대여", brandShort: "이화여자대학교 조형예술대학", equipment: "장비 찾기", guide: "이용 안내", rentals: "나의 대여", basket: "대여 바구니", return: "반납 신청하기", rent: "대여하기", heroDesc: "필요한 장비를 찾고, 가능한 시간을 확인하고, 바로 빌린다.", search: "장비명 또는 용도 검색", available: "대여 가능만", reset: "필터 초기화", detail: "상세 보기", unavailable: "대여 불가", addCart: "대여 바구니에 담기", cartEmpty: "대여 바구니가 비어 있어요", studentCheck: "학생 확인", rentalStudentCheck: "대여 학생 확인", returnStudentCheck: "반납 신청하기", name: "이름", studentNumber: "학번", email: "학교 이메일", phone: "전화번호", purpose: "이용 목적", pastRentals: "과거 대여 내역", componentCheck: "구성품을 모두 확인했나요?", languageLabel: "한국어", themeLight: "라이트 모드", themeDark: "나이트 모드" },
  en: { brand: "Ewha Womans University College of Art Equipment Rental", brandShort: "Ewha Womans University College of Art", equipment: "Find equipment", guide: "Guide", rentals: "My rentals", basket: "Rental cart", return: "Return", rent: "Rent", heroDesc: "Find the equipment you need, check availability, and rent it.", search: "Search equipment or purpose", available: "Available only", reset: "Reset filters", detail: "View details", unavailable: "Unavailable", addCart: "Add to rental cart", cartEmpty: "Your rental cart is empty", studentCheck: "Student check", rentalStudentCheck: "Rental student check", returnStudentCheck: "Return student check", name: "Name", studentNumber: "Student number", email: "School email", phone: "Phone", purpose: "Purpose", pastRentals: "Past rentals", componentCheck: "Have you checked all components?", languageLabel: "English", themeLight: "Light mode", themeDark: "Dark mode" }
};
function t(key) { return (translations[state.language] || translations.ko)[key] || translations.ko[key] || key; }
const statusLabels = { applied: "신청 대기", approved: "수령 대기", renting: "대여 중", returned: "반납 완료", cancelled: "신청 취소" };
const rentalStatusAliases = {
  "신청": "applied", "신청 대기": "applied", "승인": "approved", "승인 후 수령 대기": "approved", "수령 대기": "approved", "일부 수령": "approved",
  "대여 중": "renting", "대여중": "renting", "대여 완료": "renting", "반납 심사 중": "return_hold", "반납 대기": "return_hold", "반납 확인 대기": "return_hold",
  "반납 완료": "returned", "거절": "rejected", "신청 거절": "rejected", "취소": "cancelled", "신청 취소": "cancelled"
};
function normalizeRentalStatus(value) {
  const status = String(value || "").trim().replace(/\s+/g, " ");
  return rentalStatusAliases[status] || status || "applied";
}

const demoRentals = [
  { id: "DEMO-1", equipmentId: "PRJ-01", name: "Epson 레이저 프로젝터", symbol: "PROJ", color:"#eef5f0", startDate: "2026-11-03", endDate: "2026-11-04", purpose: "전공 발표", location: "학생회관 1층 기자재실", status: "approved" },
  { id: "DEMO-2", equipmentId: "CAM-02", name: "Canon EOS R10 키트", symbol: "CAM", color:"#eef5f0", startDate: "2026-10-27", endDate: "2026-10-29", purpose: "학과 행사 촬영", location: "미디어관 2층 장비실", status: "renting" },
  { id: "DEMO-3", equipmentId: "ETC-01", name: "DJI RS 3 Mini 짐벌", symbol: "PROJ", color:"#eef5f0", startDate: "2026-10-10", endDate: "2026-10-11", purpose: "홍보 영상 촬영", location: "미디어관 2층 장비실", status: "returned" },
  { id: "DEMO-4", equipmentId: "EVT-02", name: "이동식 X배너 거치대", symbol: "ITEM", color:"#eef5f0", startDate: "2026-11-12", endDate: "2026-11-13", purpose: "동아리 홍보 부스", location: "학생회관 B1 창고", status: "applied" }
];

const state = {
  category: "전체",
  query: "",
  preferredDate: "",
  equipmentView: localStorage.getItem(equipmentViewKey) === "list" ? "list" : "cards",
  cart: readStorage(storageKeys.cart, []),
  applications: readStorage(storageKeys.applications, []),
  availabilitySchedules: [],
  availabilityLoaded: false,
  availabilityFetchedAt: 0,
  language: localStorage.getItem(languageKey) === "en" ? "en" : "ko",
  theme: localStorage.getItem(themeKey) === "dark" ? "dark" : "light",
  operatorWishes: null,
  operatorWishesError: "",
  adminVerified: false,
  adminProfile: null
};
let returnHistory = [];
let returnProfile = null;
let returnSelectedIds = [];
let qrScanner = null;
let scannedEquipmentId = "";
let operatorReturnName = "";
let pendingApplicationForm = null;
let pendingExtensionRental = null;
let pendingReviewEquipmentId = "";
let detailReturnTarget = "";
const rentalGroupExpansion = new Map();
let studentRentalSyncTimer = null;
let authMode = "login";
let recoveryLinkPending = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("type") === "recovery";
let qrAutoAdd = false;
let qrReturning = false;
let qrAdminOperation = null;
let qrDecodeBusy = false;
let qrHandled = false;
let rentalsViewTab = "active";
let rentalsStatusFilter = "all";
let equipmentInitialization = Promise.resolve();
let authRecoverySubscription = null;
const koreanHolidays = {
  "2026-01-01": "신정", "2026-02-16": "설날 연휴", "2026-02-17": "설날", "2026-02-18": "설날 연휴",
  "2026-03-01": "삼일절", "2026-03-02": "삼일절 대체공휴일", "2026-05-01": "근로자의 날", "2026-05-05": "어린이날",
  "2026-05-24": "부처님오신날", "2026-05-25": "부처님오신날 대체공휴일", "2026-06-06": "현충일",
  "2026-08-15": "광복절", "2026-08-17": "광복절 대체공휴일", "2026-10-03": "개천절", "2026-10-05": "개천절 대체공휴일",
  "2026-10-09": "한글날", "2026-12-25": "성탄절",
  "2027-01-01": "신정", "2027-02-06": "설날 연휴", "2027-02-07": "설날", "2027-02-08": "설날 연휴",
  "2027-02-09": "설날 대체공휴일", "2027-03-01": "삼일절", "2027-05-01": "근로자의 날", "2027-05-05": "어린이날",
  "2027-05-13": "부처님오신날", "2027-06-06": "현충일", "2027-08-15": "광복절", "2027-08-16": "광복절 대체공휴일",
  "2027-10-03": "개천절", "2027-10-04": "개천절 대체공휴일", "2027-10-09": "한글날", "2027-12-25": "성탄절"
};

function getHolidayMap() {
  const custom = readStorage(storageKeys.holidays, {});
  return { ...koreanHolidays, ...(custom && typeof custom === "object" && !Array.isArray(custom) ? custom : {}) };
}

function holidayName(date) { return getHolidayMap()[date] || ""; }
function isClosedDate(date) { const weekday = new Date(`${date}T00:00:00`).getDay(); return weekday === 0 || weekday === 6 || Boolean(holidayName(date)); }

function datesBetween(start, end) {
  const dates = [];
  const cursor = new Date(`${start}T00:00:00`);
  const last = new Date(`${end}T00:00:00`);
  while (cursor <= last) { dates.push(toLocalIso(cursor)); cursor.setDate(cursor.getDate() + 1); }
  return dates;
}

const elements = {
  grid: document.querySelector("#equipmentGrid"), filters: document.querySelector("#categoryFilters"),
  search: document.querySelector("#searchInput"), preferredDate: document.querySelector("#availabilityDate"),
  result: document.querySelector("#resultSummary"), empty: document.querySelector("#emptyState"),
  detailDialog: document.querySelector("#detailDialog"), detailHeader: document.querySelector("#detailDialogHeader"), detailContent: document.querySelector("#detailContent"), detailFooter: document.querySelector("#detailDialogFooter"), equipmentPickerDialog: document.querySelector("#equipmentPickerDialog"), equipmentPickerGrid: document.querySelector("#equipmentPickerGrid"),
  equipmentPickerSearch: document.querySelector("#equipmentPickerSearch"), equipmentPickerCategories: document.querySelector("#equipmentPickerCategories"), headerProfile: document.querySelector("#headerProfile"),
  basketDialog: document.querySelector("#basketDialog"), basketBody: document.querySelector("#basketBody"),
  returnDialog: document.querySelector("#returnDialog"), returnBody: document.querySelector("#returnBody"),
  basketCount: document.querySelector("#basketCount"), rentalList: document.querySelector("#rentalList"),
  toast: document.querySelector("#toast"), authDialog: document.querySelector("#authDialog"), operatorDialog: document.querySelector("#operatorDialog"), operatorBody: document.querySelector("#operatorBody"), profileSummary: document.querySelector("#profileSummary"), rentalConfirmDialog: document.querySelector("#rentalConfirmDialog"), pickupConfirmDialog: document.querySelector("#pickupConfirmDialog"), extensionDialog: document.querySelector("#extensionDialog")
  , qrDialog: document.querySelector("#qrDialog"), qrBody: document.querySelector("#qrBody"), qrReader: document.querySelector("#qrReader"), qrResult: document.querySelector("#qrResult"), qrManualCode: document.querySelector("#qrManualCode")
};

function readStorage(key, fallback) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(fallback)) return Array.isArray(parsed) ? parsed : fallback;
    if (fallback && typeof fallback === "object") return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : fallback;
    return parsed ?? fallback;
  } catch (_) {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {
    showToast("브라우저 저장소를 사용할 수 없어 현재 창에만 보관됩니다.");
  }
}

function readStudentProfile() {
  try {
    const parsed = JSON.parse(localStorage.getItem(studentProfileKey));
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
  } catch (_) {
    return null;
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[char]);
}

function removeEnglishSectionKickers(root = document) {
  root.querySelectorAll?.(".section-kicker")?.forEach((node) => {
    if (/^[A-Z][A-Z0-9\s&·-]*$/.test(node.textContent.trim())) node.remove();
  });
}

function toLocalIso(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function formatDate(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric", weekday: "short" }).format(new Date(year, month - 1, day));
}

function showToast(message, options = {}) {
  elements.toast.textContent = message;
  elements.toast.classList.toggle("toast-centered", Boolean(options.centered));
  if (typeof elements.toast.showPopover === "function" && !elements.toast.matches(":popover-open")) elements.toast.showPopover();
  elements.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => { elements.toast.classList.remove("show", "toast-centered"); if (typeof elements.toast.hidePopover === "function") elements.toast.hidePopover(); }, 3800);
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  const button = document.querySelector("#themeToggle");
  if (button) { button.textContent = state.theme === "dark" ? "☀" : "☾"; button.setAttribute("aria-label", state.theme === "dark" ? t("themeLight") : t("themeDark")); }
}

function applyLanguage() {
  document.documentElement.lang = state.language === "en" ? "en" : "ko";
  const map = {
    ".site-header .brand-copy strong": t("brandShort"), ".desktop-nav a:nth-child(1)": t("equipment"), ".desktop-nav a:nth-child(2)": t("guide"), ".desktop-nav a:nth-child(3)": t("rentals"),
    "#basketButton span:nth-of-type(1)": t("basket"), "#returnButton": t("return"), "#rentButton span": t("rent"), "#heroReturnButton span": t("return"), "#qrButton span": state.language === "en" ? "QR Scan" : "QR 스캔",
    "#searchInput": t("search"), "#resetFilters": t("reset"), "#equipmentTitle": state.language === "en" ? "Equipment list" : "장비 목록",
    "#rentalsTitle": t("rentals"), "#basketTitle": t("basket"), "#returnTitle": t("return"), "#languageToggle": state.language === "ko" ? "EN" : "한글"
  };
  Object.entries(map).forEach(([selector, value]) => { document.querySelectorAll(selector).forEach((node) => { if (node.tagName === "INPUT") node.placeholder = value; else node.textContent = value; }); });
  const navLabels = state.language === "en" ? ["Find equipment", "Guide", "My rentals"] : ["장비 찾기", "이용 안내", "나의 대여"];
  document.querySelectorAll(".desktop-nav [data-nav-modal]").forEach((node, index) => { node.textContent = navLabels[index] || node.textContent; });
  document.querySelectorAll("[data-nav-modal='guide'].text-action").forEach((node) => { node.textContent = t("guide"); });
  document.title = t("brand");
  document.querySelectorAll(".site-header .brand-copy strong").forEach((node) => { node.textContent = t("brandShort"); });
  const footerDescription = document.querySelector(".footer-inner > div > p");
  if (footerDescription) footerDescription.textContent = state.language === "en" ? "Ewha Womans University College of Art equipment rental service" : "이화여자대학교 조형예술대학 장비대여 서비스";
  const validation = getStudentValidation();
  if (validation.setLanguage) validation.setLanguage(state.language);
  applyTheme();
  renderFilters(); renderEquipment(); renderRentals();
}

const remoteVisuals = {
  "카메라": { symbol: "CAM", color:"#eef5f0", maxDays: 14 },
  "빔프로젝터": { symbol: "PROJ", color:"#eef5f0", maxDays: 14 },
  "TV 모니터": { symbol: "TV", color:"#eef5f0", maxDays: 14 },
  "디빅스": { symbol: "DVD", color:"#eef5f0", maxDays: 14 },
  "브라켓": { symbol: "BRKT", color:"#eef5f0", maxDays: 14 },
  "HDMI 선": { symbol: "HDMI", color:"#eef5f0", maxDays: 14 }
};

const categorySymbols = { "카메라": "CAM", "빔프로젝터": "PROJ", "TV 모니터": "TV", "디빅스": "DVD", "브라켓": "BRKT", "HDMI 선": "HDMI" };
function symbolForCategory(category) { return categorySymbols[category] || "ITEM"; }

function imageUrlForCategory(category) {
  const images = {
    "카메라": "assets/equipment/camera.png",
    "빔프로젝터": "assets/equipment/projector-samsung.png",
    "TV 모니터": "assets/equipment/monitor-42.webp",
    "디빅스": "assets/equipment/divx.png",
    "브라켓": "assets/equipment/bracket-medium.jpg",
    "HDMI 선": "assets/equipment/hdmi.webp"
  };
  return images[category] || images["카메라"];
}

function imageUrlForEquipment(item) {
  if (item.imageUrl) return item.imageUrl;
  const text = `${item.name || ""} ${item.description || ""}`.toLowerCase();
  if (item.category === "카메라") return "assets/equipment/camera.png";
  if (item.category === "HDMI 선") return "assets/equipment/hdmi.webp";
  if (item.category === "디빅스") return "assets/equipment/divx.png";
  if (item.category === "브라켓") return text.includes("소형") ? "assets/equipment/bracket-small.jpeg" : "assets/equipment/bracket-medium.jpg";
  if (item.category === "TV 모니터") {
    if (text.includes("32인치")) return "assets/equipment/monitor-32.png";
    if (text.includes("55인치")) return "assets/equipment/monitor-55.png";
    if (text.includes("72인치")) return "assets/equipment/monitor-72.png";
    return "assets/equipment/monitor-42.webp";
  }
  if (item.category === "빔프로젝터") {
    if (text.includes("panasonic") || text.includes("lc-xl200k")) return "assets/equipment/projector-panasonic.png";
    if (text.includes("epson")) return "assets/equipment/projector-epson.png";
    if (text.includes("dlp")) return "assets/equipment/projector-dlp.png";
    return "assets/equipment/projector-samsung.png";
  }
  return imageUrlForCategory(item.category);
}

function normalizeRemoteEquipment(row) {
  const visual = remoteVisuals[row.equipment_type] || { symbol: "ITEM", color:"#eef5f0", maxDays: 14 };
  const displayParts = [row.model_name, row.spec].filter(Boolean);
  const name = displayParts.length ? `${row.equipment_type} · ${displayParts.join(" ")}` : row.equipment_type;
  return {
    id: row.id,
    assetNo: row.asset_no,
    name,
    modelName: row.model_name || "",
    spec: row.spec || "",
    category: row.equipment_type,
    symbol: visual.symbol,
    stock: ["대출 가능", "대여 가능"].includes(row.status) ? 1 : 0,
    total: 1,
    description: row.description || `${name} · 관리번호 ${row.asset_no}`,
    location: row.storage_location,
    status: row.status,
    imageUrl: row.image_url || "",
    damageHistory: row.damage_history || "",
    statusReason: row.status_reason || "",
    archivedAt: row.archived_at || null,
    disposedAt: row.disposed_at || null,
    deposit: "없음",
    maxDays: visual.maxDays,
    color: visual.color,
    components: Array.isArray(row.components) ? row.components : [],
    caution: "사용 후 구성품을 확인하고 보관 장소에 반납해주세요."
  };
}

async function initializeSupabaseEquipment() {
  const adapter = window.BorrowbomSupabase;
  if (!adapter) return;
  try {
    await adapter.initialize(window.BORROWBOM_SUPABASE_CONFIG);
    if (!adapter.isReady()) return;
    setupPasswordRecoveryListener(adapter);
    const result = await adapter.listEquipment();
    if (result.error || !Array.isArray(result.data) || result.data.length === 0) {
      showToast("Supabase 장비를 불러오지 못해 목업 데이터를 표시합니다.");
      return;
    }
    equipment = [...result.data.map(normalizeRemoteEquipment), ...readStorage(storageKeys.operatorEquipment, [])];
    await refreshRentalAvailability();
    categories = ["전체", ...new Set(equipment.map((item) => item.category))];
    state.category = "전체";
    renderFilters();
    renderEquipment();
  } catch (_) {
    showToast("Supabase 연결을 준비하지 못해 목업 데이터를 표시합니다.");
  }
}

async function refreshRentalAvailability() {
  const adapter = window.BorrowbomSupabase;
  let remoteSchedules = [];
  if (adapter?.isReady()) {
    try {
      const result = await adapter.listRentalAvailability(toLocalIso(new Date()));
      if (!result.error && Array.isArray(result.data)) {
        remoteSchedules = result.data.map((entry) => ({
          equipmentId: entry.equipment_id,
          startDate: entry.start_date,
          endDate: entry.end_date,
          status: "예약"
        }));
      }
    } catch (_) { /* Local schedules remain available as a fallback. */ }
  }
  const localSchedules = readStorage(storageKeys.applications, state.applications)
    .filter((request) => !request.remoteRequestId && (request.requestType || "대여") === "대여" && ["applied", "신청", "approved", "승인", "수령 대기", "일부 수령", "반납 대기", "renting", "대여 중"].includes(request.status))
    .map((request) => ({ equipmentId: request.equipmentId, startDate: request.startDate, endDate: request.endDate, status: request.status }));
  state.availabilitySchedules = [...remoteSchedules, ...localSchedules];
  state.availabilityLoaded = true;
  state.availabilityFetchedAt = Date.now();
  return state.availabilitySchedules;
}

function dateRangeHasRentalConflict(equipmentId, startDate, endDate) {
  return state.availabilitySchedules.some((rental) => rental.equipmentId === equipmentId
    && ["예약", "applied", "신청", "approved", "승인", "수령 대기", "일부 수령", "반납 대기", "renting", "대여 중"].includes(rental.status)
    && rental.startDate <= endDate && rental.endDate >= startDate);
}

function getModelItems(item) {
  return equipment.filter((entry) => entry.category === item.category && String(entry.name || "").trim().toLocaleLowerCase("ko-KR") === String(item.name || "").trim().toLocaleLowerCase("ko-KR"));
}

function equipmentUnavailableReason(item) {
  if (item?.disposedAt) return "폐기";
  if (item?.archivedAt) return "보관";
  const status = String(item?.status || "").trim();
  if (["파손·수리", "분실", "보관", "폐기", "대여 불가", "대출 불가"].includes(status)) return status;
  return "";
}

function modelUnavailableReason(modelItems) {
  if (!modelItems.length) return "등록된 장비 없음";
  const reasons = modelItems.map(equipmentUnavailableReason);
  if (reasons.every(Boolean)) return [...new Set(reasons)].join("·");
  return "";
}

function equipmentAvailableForRange(item, startDate, endDate) {
  if (equipmentUnavailableReason(item)) return false;
  if (dateRangeHasRentalConflict(item.id, startDate, endDate)) return false;
  if (Number(item.stock) > 0) return true;
  const hasSchedule = state.availabilitySchedules.some((schedule) => schedule.equipmentId === item.id);
  if (hasSchedule) return true;
  return item.category === "카메라";
}

function countModelAvailability(modelItems, startDate, endDate = startDate) {
  return modelItems.filter((item) => equipmentAvailableForRange(item, startDate, endDate)).length;
}

function renderFilters() {
  elements.filters.innerHTML = categories.map((category) => `
    <button class="filter-button${state.category === category ? " active" : ""}" type="button" data-category="${category}" aria-pressed="${state.category === category}">
      ${category}${category === "전체" ? ` <span>(${new Set(equipment.map((item) => `${item.category}:${item.name}`)).size})</span>` : ""}
    </button>`).join("");
}

function normalizeBrandModel(value) {
  return String(value || "").replace(/samsung/gi, "Samsung").replace(/canon/gi, "Canon")
    .replace(/epson/gi, "Epson").replace(/panasonic/gi, "Panasonic")
    .replace(/lc-xl200k/gi, "LC-XL200K").replace(/sp-g91/gi, "SP-G91").replace(/eos\s*r10/gi, "EOS R10").trim();
}

function equipmentDisplayFields(item) {
  const category = String(item.category || "").trim();
  const rawName = normalizeBrandModel(item.modelName || item.name || category);
  let name = rawName;
  let inferredSpec = "";
  if (!item.modelName && category) {
    const escapedCategory = category.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const withoutCategory = rawName.replace(new RegExp(`^${escapedCategory}\\s*[·|–—-]?\\s*`, "i"), "").trim();
    const tokens = withoutCategory.split(/\s*[·|–—]\s*|\s+/).filter(Boolean);
    const modelIndex = tokens.findIndex((token) => /^(?:SP|LC|DLP|EOS|RF|EF|PX|PT|EB)-?[A-Z0-9]+$/i.test(token));
    if (modelIndex >= 0) {
      const brand = tokens.slice(0, modelIndex).filter((token) => !/^\d+(?:\.\d+)?안시$/i.test(token));
      name = [...brand, tokens[modelIndex]].join(" ").trim();
      inferredSpec = tokens.filter((token, index) => index !== modelIndex && !brand.includes(token)).join(" ").trim();
    } else if (tokens.length > 1) {
      name = tokens[0];
      inferredSpec = tokens.slice(1).join(" ");
    } else name = withoutCategory || rawName;
  }
  return { name, spec: normalizeBrandModel(item.spec || inferredSpec) };
}

function equipmentDisplaySpec(item, display = equipmentDisplayFields(item)) {
  const raw = display.spec || String(item.description || "").replace(/관리번호\s+[^·]+.*$/i, "").replace(item.name || "", "").replace(/^[\s·]+/, "").trim();
  const spec = normalizeBrandModel(raw);
  if (!spec || spec.toLocaleLowerCase("ko-KR") === display.name.toLocaleLowerCase("ko-KR")) return "";
  return spec;
}

function renderEquipment() {
  const query = state.query.trim().toLocaleLowerCase("ko-KR");
  const seen = new Set();
  const models = equipment.filter((item) => {
    const modelKey = `${item.category}:${String(item.name || "").trim().toLocaleLowerCase("ko-KR")}`;
    if (seen.has(modelKey)) return false;
    seen.add(modelKey);
    return true;
  });
  const filtered = models.map((item) => ({ item, units: getModelItems(item) })).filter(({ item, units }) => {
    const categoryMatch = state.category === "전체" || item.category === state.category;
    const availabilityMatch = !state.preferredDate || countModelAvailability(units, state.preferredDate) > 0;
    const queryMatch = !query || [item.assetNo, item.name, item.category, item.description, item.location, ...item.components].join(" ").toLocaleLowerCase("ko-KR").includes(query);
    return categoryMatch && availabilityMatch && queryMatch;
  });

  const cardRows = filtered.map(({ item, units }) => {
    const viewDate = state.preferredDate || toLocalIso(new Date());
    const availableCount = countModelAvailability(units, viewDate);
    const unavailableReason = modelUnavailableReason(units);
    const countLabel = unavailableReason ? `대여 불가 · ${unavailableReason}` : `${availableCount}/${units.length}대 가능 · ${state.preferredDate ? formatDate(viewDate) : "오늘"}`;
    const cover = imageUrlForEquipment(item);
    const display = equipmentDisplayFields(item);
    const spec = equipmentDisplaySpec(item, display);
    return `<article class="equipment-card" data-detail-id="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="${escapeHtml(item.name)} ${t("detail")}">
      <div class="card-visual" style="--visual-bg:${item.color}"><img class="equipment-photo" src="${cover}" alt="${escapeHtml(item.name)} 실제 장비 사진" loading="lazy" /><span class="stock-badge ${availableCount === 0 ? "unavailable" : ""}">${escapeHtml(countLabel)}</span></div>
      <div class="card-body"><span class="model-category">${item.name.toLocaleLowerCase("ko-KR").includes(String(item.category).toLocaleLowerCase("ko-KR")) ? "" : escapeHtml(item.category)}</span><h3>${escapeHtml(display.name)}</h3>${spec ? `<p class="model-spec">${escapeHtml(spec)}</p>` : ""}<div class="card-review-row"><button class="review-card-action" type="button" data-review-item="${escapeHtml(item.id)}" aria-label="${escapeHtml(display.name)} 학생 후기 보기"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg><span>후기</span></button></div><div class="card-meta"><button class="detail-button" type="button" data-detail-id="${escapeHtml(item.id)}">상세 보기</button></div><button class="card-rent-button" type="button" data-rent-id="${escapeHtml(item.id)}" ${unavailableReason ? `disabled aria-label="대여 불가: ${escapeHtml(unavailableReason)}" title="대여 불가: ${escapeHtml(unavailableReason)}"` : ""}>${unavailableReason ? "대여 불가" : t("rent")}</button></div></article>`;
  });
  const listRows = filtered.map(({ item, units }) => {
    const viewDate = state.preferredDate || toLocalIso(new Date());
    const availableCount = countModelAvailability(units, viewDate);
    const unavailableReason = modelUnavailableReason(units);
    const countLabel = unavailableReason ? `대여 불가 · ${unavailableReason}` : `${availableCount}/${units.length}대 가능 · ${state.preferredDate ? formatDate(viewDate) : "오늘"}`;
    const display = equipmentDisplayFields(item);
    const spec = equipmentDisplaySpec(item, display);
    return `<tr><td class="list-photo-cell"><img class="equipment-list-photo" src="${imageUrlForEquipment(item)}" alt="${escapeHtml(display.name)}" loading="lazy" /></td><td class="list-name-cell"><span class="model-category">${escapeHtml(item.category)}</span><strong>${escapeHtml(display.name)}</strong>${spec ? `<small>${escapeHtml(spec)}</small>` : ""}</td><td class="list-stock-cell"><span class="stock-badge ${availableCount === 0 ? "unavailable" : ""}">${escapeHtml(countLabel)}</span></td><td class="list-actions-cell"><button class="list-rent-button" type="button" data-rent-id="${escapeHtml(item.id)}" ${unavailableReason ? `disabled aria-label="대여 불가: ${escapeHtml(unavailableReason)}" title="대여 불가: ${escapeHtml(unavailableReason)}"` : ""}>${unavailableReason ? "대여 불가" : "대여하기"}</button></td></tr>`;
  });
  elements.grid.classList.toggle("list-view", state.equipmentView === "list");
  elements.grid.innerHTML = state.equipmentView === "list"
    ? `<div class="equipment-table-wrap"><table class="equipment-table"><thead><tr><th>사진</th><th>장비 모델 / 주요 사양</th><th>대여 가능 수량</th><th>대여</th></tr></thead><tbody>${listRows.join("")}</tbody></table></div>`
    : cardRows.join("");
  document.querySelectorAll("[data-equipment-view]").forEach((button) => { const active = button.dataset.equipmentView === state.equipmentView; button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active)); });
  if (elements.result) elements.result.replaceChildren();
  elements.empty.hidden = filtered.length > 0;
  elements.grid.hidden = filtered.length === 0;
}

function renderEquipmentPicker() {
  const query = String(elements.equipmentPickerSearch?.value || "").trim().toLocaleLowerCase("ko-KR");
  const category = elements.equipmentPickerCategories?.dataset.category || "전체";
  const seen = new Set();
  const models = equipment.filter((item) => {
    const key = `${item.category}:${String(item.name || "").trim().toLocaleLowerCase("ko-KR")}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return (category === "전체" || item.category === category) && (!query || `${item.name} ${item.description}`.toLocaleLowerCase("ko-KR").includes(query));
  });
  elements.equipmentPickerGrid.innerHTML = models.map((item) => { const display = equipmentDisplayFields(item); const units = getModelItems(item); const unavailableReason = modelUnavailableReason(units); return `<article class="equipment-card" data-picker-detail="${escapeHtml(item.id)}"><div class="card-visual" style="--visual-bg:${item.color}"><img class="equipment-photo" src="${imageUrlForEquipment(item)}" alt="${escapeHtml(display.name)} 실제 장비 사진" loading="lazy" /><span class="stock-badge ${unavailableReason ? "unavailable" : ""}">${unavailableReason ? `대여 불가 · ${escapeHtml(unavailableReason)}` : `${units.length}대 보유`}</span></div><div class="card-body"><span class="model-category">${escapeHtml(item.category)}</span><h3>${escapeHtml(display.name)}</h3><p class="model-spec">${escapeHtml(display.spec || "주요 사양 미등록")}</p><div class="picker-review-row"><button class="review-card-action" type="button" data-review-item="${escapeHtml(item.id)}" aria-label="${escapeHtml(display.name)} 학생 후기 보기"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg><span>후기</span></button></div><div class="picker-card-actions"><button class="card-rent-button" type="button" data-picker-rent="${escapeHtml(item.id)}" ${unavailableReason ? `disabled title="대여 불가: ${escapeHtml(unavailableReason)}"` : ""}>${unavailableReason ? "대여 불가" : "대여 일정 선택"}</button></div></div></article>`; }).join("");
  if (!models.length) elements.equipmentPickerGrid.innerHTML = `<div class="rental-empty">검색 조건에 맞는 장비가 없습니다.</div>`;
}

async function openEquipmentPicker() {
  const renderPickerCategories = () => {
    const pickerCategories = ["전체", ...new Set(equipment.map((item) => item.category).filter(Boolean))];
    elements.equipmentPickerCategories.innerHTML = pickerCategories.map((category) => `<button class="filter-button${category === "전체" ? " active" : ""}" type="button" data-picker-category="${escapeHtml(category)}" aria-pressed="${category === "전체"}">${escapeHtml(category)}${category === "전체" ? ` <span>(${new Set(equipment.map((item) => `${item.category}:${item.name}`)).size})</span>` : ""}</button>`).join("");
    elements.equipmentPickerCategories.dataset.category = "전체";
  };
  renderPickerCategories();
  elements.equipmentPickerSearch.value = "";
  renderEquipmentPicker();
  openDialog(elements.equipmentPickerDialog);
  await equipmentInitialization;
  if (elements.equipmentPickerDialog.open) {
    renderPickerCategories();
    renderEquipmentPicker();
  }
}

function openReviewsForItem(id) {
  if (!readStudentProfile()) {
    pendingReviewEquipmentId = id;
    authMode = "login";
    openStudentCheck("reviews");
    return;
  }
  openDetail(id);
  window.requestAnimationFrame(() => {
    const reviews = elements.detailContent.querySelector(".equipment-reviews");
    if (!reviews) return;
    const contentTop = elements.detailContent.getBoundingClientRect().top;
    elements.detailContent.scrollTop += reviews.getBoundingClientRect().top - contentTop;
  });
}

function openDetailFromPicker(id) {
  detailReturnTarget = "picker";
  if (elements.equipmentPickerDialog.open) elements.equipmentPickerDialog.close();
  openDetail(id);
}

function openDetailFromBasket(id) {
  detailReturnTarget = "basket";
  if (elements.basketDialog.open) elements.basketDialog.close();
  openDetail(id);
}

function closeDetailAndReturn() {
  if (detailReturnTarget) {
    const returnTarget = detailReturnTarget;
    detailReturnTarget = "";
    if (elements.detailDialog.open) elements.detailDialog.close();
    const targetDialog = returnTarget === "picker" ? elements.equipmentPickerDialog : elements.basketDialog;
    if (returnTarget === "basket") renderBasket();
    if (!targetDialog.open) targetDialog.showModal();
    syncModalScroll();
    return;
  }
  closeDialog(elements.detailDialog);
}

function openDetail(id) {
  const item = equipment.find((entry) => entry.id === id);
  if (!item) {
    console.error("Equipment detail requested for an unknown id", id);
    showToast("장비 정보를 찾을 수 없습니다. 목록을 새로고침한 뒤 다시 시도해주세요.");
    return;
  }
  const availabilityRefresh = (!state.availabilityLoaded || Date.now() - state.availabilityFetchedAt > 5000)
    ? refreshRentalAvailability().catch((error) => { console.error("Rental availability refresh failed", error); return state.availabilitySchedules; })
    : null;
  const display = equipmentDisplayFields(item);
  const modelItems = getModelItems(item);
  const modelItemIds = new Set(modelItems.map((entry) => entry.id));
  const canViewReviews = Boolean(readStudentProfile());
  const today = new Date();
  const min = toLocalIso(today);
  const max = toLocalIso(addDays(today, 365));
  const cartSchedule = state.cart.find((entry) => modelItemIds.has(entry.equipmentId));
  let selectedStart = cartSchedule?.startDate || state.preferredDate || min;
  if (!cartSchedule) {
    while (selectedStart <= max && (countModelAvailability(modelItems, selectedStart) === 0 || holidayName(selectedStart) || [0, 6].includes(new Date(`${selectedStart}T00:00:00`).getDay()))) selectedStart = toLocalIso(addDays(new Date(`${selectedStart}T00:00:00`), 1));
    if (selectedStart > max) selectedStart = min;
  }
  let defaultEnd = cartSchedule?.endDate || selectedStart;
  if (!cartSchedule) {
    const endLimit = toLocalIso(addDays(new Date(`${selectedStart}T00:00:00`), item.maxDays - 1));
    for (const date of datesBetween(selectedStart, endLimit)) {
      if (date > max || countModelAvailability(modelItems, selectedStart, date) === 0) break;
      if (isClosedDate(date)) continue;
      defaultEnd = date;
    }
  }
  const initialUnit = cartSchedule?.equipmentId || (modelItems[0]?.id === item.id || equipmentUnavailableReason(item) ? "auto" : item.id);
  const availableInitial = countModelAvailability(modelItems, selectedStart, defaultEnd);
  const canManageHolidays = state.adminVerified;
  const upcomingSchedules = [...new Map(state.availabilitySchedules.filter((schedule) => modelItemIds.has(schedule.equipmentId) && schedule.endDate >= min).map((schedule) => [`${schedule.equipmentId}:${schedule.startDate}:${schedule.endDate}`, schedule])).values()].sort((a, b) => a.startDate.localeCompare(b.startDate));
  const scheduleMarkup = upcomingSchedules.length ? `<div class="calendar-reservation-list"><strong>예약·대여 일정</strong>${upcomingSchedules.map((schedule) => `<p>${formatDate(schedule.startDate)} 대여 · ${formatDate(schedule.endDate)} 반납 예정</p>`).join("")}</div>` : `<div class="calendar-reservation-list"><strong>예약·대여 일정</strong><p>표시할 예약 일정이 없습니다.</p></div>`;
  const holidayAdminButton = canManageHolidays ? `<button class="holiday-admin-button" type="button">관리자 휴일 설정</button>` : "";
  elements.detailHeader.innerHTML = `<div><p class="section-kicker">${escapeHtml(item.category)} · 모델별 장비 ${modelItems.length}대</p><h2 id="detailTitle">${escapeHtml(display.name)}</h2></div><button class="icon-button close-detail" type="button" aria-label="상세 창 닫기">×</button>`;
  elements.detailHeader.hidden = false;
  elements.detailContent.innerHTML = `
    <div class="detail-layout">
      <div class="detail-left-column"><div class="detail-visual" style="--visual-bg:${item.color}"><img class="detail-photo" src="${imageUrlForEquipment(item)}" alt="${escapeHtml(display.name)} 실제 장비 사진" /></div><section class="detail-left-info"><h3>주요 사양</h3><p class="detail-description">${escapeHtml(display.spec || String(item.description || "주요 사양 미등록").replace(/관리번호\s+[^·]+.*$/i, "").trim())}</p><div class="detail-section detail-components"><h3>구성품</h3><ul>${item.components.map((part) => `<li>${escapeHtml(part)}</li>`).join("")}</ul></div></section></div>
      <div class="detail-pane">
        <form id="dateForm" novalidate>
          <div class="detail-section detail-date-section">
            <h3>대여 기간</h3>
            <div class="date-fields">
              <div class="field"><label for="startDateButton">대여일</label><button class="date-trigger" id="startDateButton" type="button" data-date-trigger="startDate" aria-expanded="false" aria-controls="dateCalendar">${formatDate(selectedStart)}</button><input id="startDate" name="startDate" type="hidden" value="${selectedStart}" required /></div>
              <div class="field"><label for="endDateButton">반납일</label><button class="date-trigger" id="endDateButton" type="button" data-date-trigger="endDate" aria-expanded="false" aria-controls="dateCalendar">${formatDate(defaultEnd)}</button><input id="endDate" name="endDate" type="hidden" value="${defaultEnd}" required /></div>
            </div>
            <div class="date-calendar" id="dateCalendar" data-date-calendar hidden><div class="date-calendar-heading"><button type="button" data-calendar-shift="-1" aria-label="이전 달">‹</button><strong data-calendar-title aria-live="polite"></strong><button type="button" data-calendar-shift="1" aria-label="다음 달">›</button></div><div class="date-calendar-grid" data-calendar-grid></div><p class="date-calendar-legend"><span class="calendar-legend-booked">밑줄: 예약된 장비 있음</span><span class="calendar-legend-full">회색: 전체 예약 마감</span><span class="calendar-legend-holiday">빨강: 휴일</span></p>${scheduleMarkup}</div>
            <p class="date-availability-note">밑줄은 일부 또는 전체 장비가 예약된 날짜예요. 전체 마감일은 선택할 수 없고, 일부 예약일은 남은 관리번호를 선택할 수 있어요.</p>
            <p class="holiday-note">주말 및 지정 휴무일에는 수령·반납이 불가능합니다.</p>
            ${holidayAdminButton}
            <p class="form-error" id="dateError" role="alert"></p>
          </div>
          <div class="field model-unit-field"><label for="equipmentUnit">장비 선택</label><select id="equipmentUnit" name="equipmentUnit"><option value="auto" ${initialUnit === "auto" ? "selected" : ""}>가능한 장비 자동 배정</option>${modelItems.map((unit) => { const reason = equipmentUnavailableReason(unit); return `<option value="${escapeHtml(unit.id)}" ${initialUnit === unit.id ? "selected" : ""} ${reason ? `disabled title="대여 불가: ${escapeHtml(reason)}"` : ""}>${escapeHtml(unit.assetNo || unit.id)}${reason ? ` · ${escapeHtml(reason)}` : unit.id === initialUnit ? " · 선택됨" : ""}</option>`; }).join("")}</select><small>원하는 관리번호를 직접 선택하거나 자동 배정을 이용할 수 있습니다.</small></div>
          <div class="field model-quantity-field"><label for="equipmentQuantity">대여 수량</label><select id="equipmentQuantity" name="equipmentQuantity" ${initialUnit !== "auto" || availableInitial === 0 ? "disabled" : ""}>${Array.from({length: Math.max(1, availableInitial)}, (_, index) => `<option value="${index + 1}" ${index === 0 ? "selected" : ""}>${index + 1}대</option>`).join("")}</select><small class="quantity-availability">선택 기간 대여 가능 ${availableInitial}대</small></div>
        </form>
        <div class="detail-facts">
          <div class="fact"><span>최대 대여</span><strong>${item.maxDays}일</strong></div>
          <div class="fact"><span>수령 장소</span><strong>${item.location}</strong></div>
          <div class="fact"><span>보증 방식</span><strong>${item.deposit}</strong></div>
        </div>
        <div class="detail-section"><h3>사용 전 확인</h3><div class="caution"><span aria-hidden="true">⚠</span><span>${item.caution}</span></div></div>
        ${canViewReviews ? `<section class="equipment-reviews" data-review-asset="${escapeHtml(item.assetNo || item.id)}">
          <div class="review-heading"><div><p class="section-kicker">STUDENT REVIEWS</p><h3>학생 리뷰와 촬영 예시</h3><p>학생들의 사용 경험과 장비별 촬영 예시를 확인해보세요.</p></div></div>
          <div class="review-scoreboard" data-review-summary><strong class="review-score" data-review-score>—</strong><div class="review-score-copy"><span class="review-stars" data-review-stars>☆☆☆☆☆</span><strong data-review-count>아직 등록된 리뷰가 없어요</strong></div></div>
          <div class="review-list" data-review-list><p class="review-empty">리뷰를 불러오는 중이에요.</p></div>
          <details class="review-write"><summary>이 장비 후기 남기기</summary>
            <form class="review-form" data-review-form>
              <div class="review-fields">
                <div class="field"><label>별점</label><select name="rating" required><option value="5">★★★★★ · 5점</option><option value="4">★★★★☆ · 4점</option><option value="3">★★★☆☆ · 3점</option><option value="2">★★☆☆☆ · 2점</option><option value="1">★☆☆☆☆ · 1점</option></select></div>
                <div class="field"><label for="reviewAlias">닉네임 <small>선택 · 기본 익명</small></label><input id="reviewAlias" name="alias" maxlength="24" placeholder="익명" /></div>
                <div class="field review-wide"><label for="reviewText">사용 후기</label><textarea id="reviewText" name="review" required maxlength="600" placeholder="사용감, 준비하면 좋은 점 등을 적어주세요."></textarea></div>
                <div class="field review-wide"><label for="reviewSampleUrl">촬영 예시 링크 <small>선택</small></label><input id="reviewSampleUrl" name="sampleUrl" type="url" maxlength="1000" placeholder="공개 이미지/영상 링크 (https://...)" /><small class="review-help">사진을 공유하려면 공개된 이미지 링크를 붙여넣어 주세요.</small></div>
              </div>
              <p class="form-error" data-review-error role="alert"></p>
              <button class="secondary-button" type="submit">리뷰 등록</button>
            </form>
          </details>
        </section>` : ""}
      </div>
    </div>`;
  elements.detailFooter.innerHTML = `<div class="detail-add-feedback" role="status" aria-live="polite" hidden></div><button class="primary-button detail-submit${cartSchedule ? " is-added" : ""}" type="submit" form="dateForm">대여 바구니에 담기</button>`;
  elements.detailFooter.hidden = false;
  elements.detailContent.scrollTop = 0;
  const form = elements.detailContent.querySelector("#dateForm");
  removeEnglishSectionKickers(elements.detailHeader);
  removeEnglishSectionKickers(elements.detailContent);
  const startInput = form.elements.startDate;
  const endInput = form.elements.endDate;
  const calendar = form.querySelector("[data-date-calendar]");
  const calendarGrid = calendar.querySelector("[data-calendar-grid]");
  const calendarTitle = calendar.querySelector("[data-calendar-title]");
  const unitSelector = form.elements.equipmentUnit;
  const quantitySelector = form.elements.equipmentQuantity;
  const updateQuantityOptions = () => {
    const chosen = unitSelector.value === "auto" ? null : modelItems.find((unit) => unit.id === unitSelector.value);
    const available = (chosen ? [chosen] : modelItems).filter((unit) => equipmentAvailableForRange(unit, startInput.value, endInput.value) && !state.cart.some((entry) => entry.equipmentId === unit.id && entry.equipmentId !== cartSchedule?.equipmentId && entry.startDate <= endInput.value && entry.endDate >= startInput.value)).length;
    const previous = Number(quantitySelector.value || 1);
    quantitySelector.innerHTML = Array.from({ length: Math.max(1, available) }, (_, index) => `<option value="${index + 1}">${index + 1}대</option>`).join("");
    quantitySelector.disabled = unitSelector.value !== "auto" || available === 0;
    quantitySelector.value = String(Math.min(previous, Math.max(1, available)));
    form.querySelector(".quantity-availability").textContent = `선택 기간 대여 가능 ${available}대`;
  };
  const rangeUnavailable = (startDate, endDate) => {
    if (unitSelector.value === "auto") return countModelAvailability(modelItems, startDate, endDate) === 0;
    const selectedUnit = modelItems.find((unit) => unit.id === unitSelector.value);
    return !selectedUnit || !equipmentAvailableForRange(selectedUnit, startDate, endDate);
  };
  let activeDateField = "startDate";
  let calendarMonth = new Date(`${selectedStart}T00:00:00`);
  const updateDateLabels = () => {
    form.querySelector("#startDateButton").textContent = formatDate(startInput.value);
    form.querySelector("#endDateButton").textContent = formatDate(endInput.value);
  };
  const dateIsUnavailable = (date) => {
    const weekday = new Date(`${date}T00:00:00`).getDay();
    if (date < min || date > max || [0, 6].includes(weekday) || holidayName(date)) return true;
    if (activeDateField === "startDate") return rangeUnavailable(date, date);
    const lastAllowedEnd = toLocalIso(addDays(new Date(`${startInput.value}T00:00:00`), item.maxDays - 1));
    // 대여 기간 중간의 주말·휴일은 허용하고, 수령/반납일만 휴무일에서 막습니다.
    return date < startInput.value || date > lastAllowedEnd || rangeUnavailable(startInput.value, date);
  };
  const renderDateCalendar = () => {
    const year = calendarMonth.getFullYear();
    const month = calendarMonth.getMonth();
    calendarTitle.textContent = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" }).format(calendarMonth);
    const monthStart = new Date(year, month, 1);
    const monthDays = new Date(year, month + 1, 0).getDate();
    const cells = Array.from({ length: monthStart.getDay() }, () => '<span class="calendar-empty" aria-hidden="true"></span>');
    for (let day = 1; day <= monthDays; day += 1) {
      const date = toLocalIso(new Date(year, month, day));
      const holiday = holidayName(date);
      const weekend = [0, 6].includes(new Date(`${date}T00:00:00`).getDay());
      const closed = holiday || weekend;
      const booked = modelItems.some((unit) => dateRangeHasRentalConflict(unit.id, date, date));
      const availableUnits = countModelAvailability(modelItems, date);
      const fullyBooked = booked && availableUnits === 0;
      const selectedUnitUnavailable = unitSelector.value !== "auto" && dateRangeHasRentalConflict(unitSelector.value, date, date);
      const partiallyBooked = booked && !fullyBooked;
      const selected = date === startInput.value || date === endInput.value;
      const inRange = date > startInput.value && date < endInput.value;
      const disabled = dateIsUnavailable(date);
      const bookingLabel = fullyBooked ? "전체 장비 예약 마감 · 선택 불가" : selectedUnitUnavailable ? "선택한 관리번호 예약됨 · 선택 불가" : partiallyBooked ? `일부 장비 예약됨 · ${availableUnits}대 선택 가능` : "";
      const label = `${date}${holiday ? ` · ${holiday}` : weekend ? " · 주말 휴무" : bookingLabel ? ` · ${bookingLabel}` : ""}`;
      cells.push(`<button type="button" class="calendar-day${closed ? " is-holiday" : ""}${booked ? " is-booked" : ""}${partiallyBooked ? " is-partially-booked" : ""}${fullyBooked ? " is-fully-booked" : ""}${selected ? " is-selected" : ""}${inRange ? " is-in-range" : ""}" data-calendar-day="${date}" aria-label="${label}" ${disabled ? "disabled" : ""}>${day}</button>`);
    }
    calendarGrid.innerHTML = `<span class="calendar-weekday">일</span><span class="calendar-weekday">월</span><span class="calendar-weekday">화</span><span class="calendar-weekday">수</span><span class="calendar-weekday">목</span><span class="calendar-weekday">금</span><span class="calendar-weekday">토</span>${cells.join("")}`;
    const monthKey = `${year}-${String(month + 1).padStart(2, "0")}`;
    const minMonth = min.slice(0, 7);
    const maxMonth = max.slice(0, 7);
    calendar.querySelector('[data-calendar-shift="-1"]').disabled = monthKey <= minMonth;
    calendar.querySelector('[data-calendar-shift="1"]').disabled = monthKey >= maxMonth;
  };
  const openCalendarFor = (fieldName) => {
    activeDateField = fieldName;
    const value = fieldName === "startDate" ? startInput.value : endInput.value;
    calendarMonth = new Date(`${(value || min).slice(0, 7)}-01T00:00:00`);
    calendar.hidden = false;
    form.querySelectorAll("[data-date-trigger]").forEach((button) => button.setAttribute("aria-expanded", String(button.dataset.dateTrigger === fieldName)));
    renderDateCalendar();
  };
  form.querySelectorAll("[data-date-trigger]").forEach((button) => button.addEventListener("click", () => {
    const sameFieldOpen = !calendar.hidden && activeDateField === button.dataset.dateTrigger;
    if (sameFieldOpen) {
      calendar.hidden = true;
      button.setAttribute("aria-expanded", "false");
    } else openCalendarFor(button.dataset.dateTrigger);
  }));
  calendar.addEventListener("click", (event) => {
    const shift = event.target.closest("[data-calendar-shift]");
    if (shift && !shift.disabled) {
      calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + Number(shift.dataset.calendarShift), 1);
      renderDateCalendar();
      return;
    }
    const day = event.target.closest("[data-calendar-day]");
    if (!day || day.disabled) return;
    if (activeDateField === "startDate") {
      startInput.value = day.dataset.calendarDay;
      if (endInput.value < startInput.value || rangeUnavailable(startInput.value, endInput.value) || isClosedDate(endInput.value)) {
        endInput.value = startInput.value;
        const limit = toLocalIso(addDays(new Date(`${startInput.value}T00:00:00`), item.maxDays - 1));
        for (const date of datesBetween(startInput.value, limit)) {
          if (date > max || isClosedDate(date) || rangeUnavailable(startInput.value, date)) break;
          endInput.value = date;
        }
      }
    } else endInput.value = day.dataset.calendarDay;
    updateDateLabels();
    updateQuantityOptions();
    form.querySelector("#dateError").textContent = "";
    calendar.hidden = true;
    form.querySelectorAll("[data-date-trigger]").forEach((button) => button.setAttribute("aria-expanded", "false"));
  });
  form.addEventListener("refresh-availability-calendar", () => { if (!calendar.hidden) renderDateCalendar(); updateQuantityOptions(); });
  unitSelector.addEventListener("change", () => { updateQuantityOptions(); if (!calendar.hidden) renderDateCalendar(); });
  updateDateLabels();
  updateQuantityOptions();
  form.querySelector(".holiday-admin-button")?.addEventListener("click", () => {
    const date = window.prompt("지정할 휴일 날짜를 입력하세요 (YYYY-MM-DD)");
    if (!/^\\d{4}-\\d{2}-\\d{2}$/.test(String(date || ""))) return;
    const name = window.prompt("휴일 이름을 입력하세요", "학교 지정 휴일") || "학교 지정 휴일";
    const custom = readStorage(storageKeys.holidays, {});
    custom[date] = name.trim() || "학교 지정 휴일";
    writeStorage(storageKeys.holidays, custom);
    showToast(`${date} ${custom[date]} 휴일을 저장했어요.`);
    renderDateCalendar();
  });
  form.addEventListener("submit", (event) => addToCart(event, item));
  const reviewForm = elements.detailContent.querySelector("[data-review-form]");
  if (reviewForm) { reviewForm.addEventListener("submit", (event) => submitEquipmentReview(event, item)); loadEquipmentReviews(item); }
  openDialog(elements.detailDialog);
  if (availabilityRefresh) availabilityRefresh.then(() => {
    if (form.isConnected) form.dispatchEvent(new Event("refresh-availability-calendar"));
  });
}

function safeReviewUrl(value) {
  try { const url = new URL(String(value || "")); return url.protocol === "https:" ? url.href : ""; } catch (_) { return ""; }
}

function renderEquipmentReviews(item, reviews) {
  const list = elements.detailContent.querySelector("[data-review-list]");
  const reviewSection = list?.closest("[data-review-asset]");
  if (!list || reviewSection?.dataset.reviewAsset !== String(item.assetNo || item.id)) return;
  const score = elements.detailContent.querySelector("[data-review-score]");
  const stars = elements.detailContent.querySelector("[data-review-stars]");
  const count = elements.detailContent.querySelector("[data-review-count]");
  if (score && stars && count) {
    const average = reviews.length ? reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / reviews.length : 0;
    score.textContent = reviews.length ? average.toFixed(1) : "—";
    stars.textContent = reviews.length ? `${"★".repeat(Math.round(average))}${"☆".repeat(5 - Math.round(average))}` : "☆☆☆☆☆";
    count.textContent = reviews.length ? `리뷰 ${reviews.length}개` : "첫 리뷰를 기다리고 있어요";
  }
  list.innerHTML = reviews.length ? reviews.map((review) => {
    const url = safeReviewUrl(review.sample_url || review.sampleUrl);
    const isImage = url && /\.(avif|gif|jpe?g|png|webp)(\?.*)?$/i.test(url);
    return `<article class="review-card"><div class="review-card-top"><strong>${escapeHtml(review.reviewer_alias || review.alias || "익명")}</strong><span class="review-stars" aria-label="${Number(review.rating) || 5}점">${"★".repeat(Math.max(1, Math.min(5, Number(review.rating) || 5)))}${"☆".repeat(5 - Math.max(1, Math.min(5, Number(review.rating) || 5)))}</span></div><p>${escapeHtml(review.review_text || review.review || "")}</p>${url ? `<a class="review-sample-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${isImage ? `<img src="${escapeHtml(url)}" alt="${escapeHtml(item.name)} 촬영 예시" loading="lazy" />` : "촬영 예시 보기 ↗"}</a>` : ""}<small>${escapeHtml(review.created_at ? new Date(review.created_at).toLocaleDateString("ko-KR") : "이 기기에서 작성")}</small></article>`;
  }).join("") : `<p class="review-empty">아직 등록된 리뷰가 없어요. 첫 사용 후기를 남겨주세요.</p>`;
}

async function loadEquipmentReviews(item) {
  const assetNo = String(item.assetNo || item.id);
  let reviews = [];
  if (window.BorrowbomSupabase?.isReady()) {
    const result = await window.BorrowbomSupabase.listEquipmentReviews(assetNo);
    if (!result.error && Array.isArray(result.data)) reviews = result.data;
  } else {
    const saved = readStorage(storageKeys.equipmentReviews, {});
    reviews = Array.isArray(saved[assetNo]) ? saved[assetNo] : [];
  }
  renderEquipmentReviews(item, reviews);
}

async function submitEquipmentReview(event, item) {
  event.preventDefault();
  const form = event.currentTarget;
  const error = form.querySelector("[data-review-error]");
  const button = form.querySelector("button[type=submit]");
  const review = form.elements.review.value.trim();
  const alias = form.elements.alias.value.trim() || "익명";
  const rating = Number(form.elements.rating.value);
  const sampleUrl = safeReviewUrl(form.elements.sampleUrl.value.trim());
  if (review.length < 2 || !Number.isInteger(rating) || rating < 1 || rating > 5) { error.textContent = "별점과 두 글자 이상의 후기를 입력해주세요."; return; }
  if (form.elements.sampleUrl.value.trim() && !sampleUrl) { error.textContent = "촬영 예시 링크는 https:// 주소를 입력해주세요."; return; }
  error.textContent = "";
  button.disabled = true;
  const payload = { assetNo: String(item.assetNo || item.id), rating, alias: alias.slice(0, 24), review, sampleUrl };
  if (window.BorrowbomSupabase?.isReady()) {
    const result = await window.BorrowbomSupabase.createEquipmentReview(payload);
    if (result.error) { error.textContent = "리뷰를 저장하지 못했어요. 잠시 후 다시 시도해주세요."; button.disabled = false; return; }
  } else {
    const saved = readStorage(storageKeys.equipmentReviews, {});
    saved[payload.assetNo] = [{ ...payload, created_at: new Date().toISOString() }, ...(Array.isArray(saved[payload.assetNo]) ? saved[payload.assetNo] : [])].slice(0, 50);
    writeStorage(storageKeys.equipmentReviews, saved);
  }
  form.reset();
  showToast("리뷰를 등록했어요. 감사합니다!");
  await loadEquipmentReviews(item);
  const currentForm = elements.detailContent.querySelector("[data-review-form]");
  if (currentForm) currentForm.querySelector("button[type=submit]").disabled = false;
}

async function addToCart(event, item) {
  event.preventDefault();
  const form = event.currentTarget;
  const startDate = form.elements.startDate.value;
  const endDate = form.elements.endDate.value;
  const error = form.querySelector("#dateError");
  const today = toLocalIso(new Date());
  if (!startDate || !endDate) {
    error.textContent = "대여일과 반납일을 모두 선택해주세요.";
    return;
  }
  await refreshRentalAvailability();
  form.dispatchEvent(new Event("refresh-availability-calendar"));
  const modelItems = getModelItems(item);
  const requestedUnit = form.elements.equipmentUnit.value;
  const requestedCount = requestedUnit === "auto" ? Number(form.elements.equipmentQuantity.value || 1) : 1;
  const reusableCartUnitId = state.cart.find((entry) => modelItems.some((unit) => unit.id === entry.equipmentId) && entry.startDate <= endDate && entry.endDate >= startDate)?.equipmentId;
  const availableUnits = modelItems.filter((unit) => equipmentAvailableForRange(unit, startDate, endDate) && (unit.id === reusableCartUnitId || !state.cart.some((entry) => entry.equipmentId === unit.id && entry.startDate <= endDate && entry.endDate >= startDate)));
  const assignedUnits = requestedUnit === "auto" ? availableUnits.slice(0, requestedCount) : availableUnits.filter((unit) => unit.id === requestedUnit).slice(0, 1);
  if (!assignedUnits.length || assignedUnits.length < requestedCount) {
    const message = "해당 장비는 대여 중으로 대여가 불가합니다.";
    error.textContent = message;
    showToast(message, { centered: true });
    return;
  }
  if (startDate < today || endDate < startDate) {
    error.textContent = "오늘 이후의 올바른 대여 기간을 선택해주세요.";
    return;
  }
  const closedDate = [startDate, endDate].find(isClosedDate);
  if (closedDate) {
    error.textContent = `${holidayName(closedDate) || "주말"}에는 수령·반납할 수 없어요. 다른 날짜를 선택해주세요.`;
    return;
  }
  const days = Math.round((new Date(`${endDate}T00:00:00`) - new Date(`${startDate}T00:00:00`)) / 86400000) + 1;
  if (days > item.maxDays) {
    error.textContent = `이 장비는 최대 ${item.maxDays}일까지 대여할 수 있어요.`;
    return;
  }
  error.textContent = "";
  assignedUnits.forEach((assignedUnit) => {
    const cartEntry = { equipmentId: assignedUnit.id, assetNo: assignedUnit.assetNo || assignedUnit.id, name: item.name, startDate, endDate };
    const existingIndex = state.cart.findIndex((entry) => entry.equipmentId === assignedUnit.id);
    if (existingIndex >= 0) state.cart[existingIndex] = cartEntry;
    else state.cart.push(cartEntry);
  });
  writeStorage(storageKeys.cart, state.cart);
  updateBasketCount();
  const addButton = elements.detailFooter.querySelector(".detail-submit");
  addButton.textContent = `${assignedUnits.length}대 장비를 담았어요`;
  addButton.classList.add("is-added");
  const feedback = elements.detailFooter.querySelector(".detail-add-feedback");
  if (feedback) {
    feedback.textContent = `${assignedUnits.length}대 장비를 대여 바구니에 넣었습니다.`;
    feedback.hidden = false;
    feedback.classList.remove("is-visible");
    void feedback.offsetWidth;
    feedback.classList.add("is-visible");
    window.clearTimeout(feedback.hideTimer);
    feedback.hideTimer = window.setTimeout(() => {
      feedback.classList.remove("is-visible");
      feedback.hidden = true;
    }, 2600);
  }
  if (elements.basketDialog.open) renderBasket();
  else if (!feedback) showToast("대여 바구니에 넣었습니다.", { centered: true });
}

function renderBasket() {
  if (state.cart.length === 0) {
    elements.basketBody.innerHTML = `
      <div class="empty-basket"><span class="empty-basket-mark" aria-hidden="true">CART</span><h3>${t("cartEmpty")}</h3><p>${state.language === "en" ? "Find equipment and choose a rental schedule." : "필요한 장비를 찾고 대여 일정을 선택해주세요."}</p><button class="secondary-button browse-equipment" type="button">${t("equipment")}</button></div>`;
    return;
  }
  const items = state.cart.map((entry) => ({ ...entry, item: equipment.find((item) => item.id === entry.equipmentId) })).filter((entry) => entry.item);
  elements.basketBody.innerHTML = `
    <div class="basket-items">
      ${items.map(({ item, startDate, endDate }) => `
        <div class="basket-item">
          <div class="basket-item-visual" aria-hidden="true"><img src="${imageUrlForEquipment(item)}" alt="" /></div>
          <div><strong>${item.name}</strong><span>${formatDate(startDate)} – ${formatDate(endDate)} · ${item.location}</span><button class="basket-date-button" type="button" data-edit-dates="${escapeHtml(item.id)}">일정 변경</button></div>
          <button class="remove-button" type="button" data-remove-id="${item.id}" aria-label="${item.name} 바구니에서 삭제">삭제</button>
        </div>`).join("")}
    </div>
    <form id="applicationForm" novalidate>
      <div class="student-fields">
        <div class="field"><label for="requesterName">${t("name")} <span aria-hidden="true">*</span></label><input id="requesterName" name="requesterName" type="text" autocomplete="name" placeholder="${state.language === "en" ? "Your name" : "홍길동"}" required /></div>
        <div class="field"><label for="requesterPhone">${t("phone")} <span aria-hidden="true">*</span></label><input id="requesterPhone" name="requesterPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="010-0000-0000" required /></div>
        <div class="field"><label for="requesterEmail">${t("email")} <span aria-hidden="true">*</span></label><input id="requesterEmail" name="requesterEmail" type="email" inputmode="email" autocomplete="email" placeholder="name@ewhain.net 또는 name@ewha.ac.kr" required /></div>
        <div class="field"><label for="studentNumber">${t("studentNumber")} <span aria-hidden="true">*</span></label><input id="studentNumber" name="studentNumber" type="text" inputmode="text" pattern="[A-Za-z0-9]{4,20}" minlength="4" maxlength="20" autocomplete="off" placeholder="${state.language === "en" ? "4–20 letters and numbers" : "영문·숫자 4~20자"}" required /></div>
      </div>
      <p class="form-error" id="studentError" role="alert"></p>
      <div class="purpose-field">
        <label for="rentalPurpose">이용 목적 <span aria-hidden="true">*</span></label>
        <textarea id="rentalPurpose" name="purpose" maxlength="100" placeholder="예: 전공 수업 팀 프로젝트 영상 촬영" required></textarea>
        <span class="char-count"><span id="purposeCount">0</span>/100자</span>
        <p class="form-error" id="purposeError" role="alert"></p>
      </div>
      <div class="basket-summary"><span>신청 장비</span><strong>${items.length}개</strong></div>
      <p class="application-ready-hint" id="applicationReadyHint" aria-live="polite"></p>
      <button class="primary-button submit-application" type="submit" disabled>대여 신청 완료하기</button>
      <p class="basket-notice">신청 후 담당자 승인이 필요하며, 결과는 나의 대여에서 확인할 수 있어요.</p>
    </form>`;
  const applicationForm = elements.basketBody.querySelector("#applicationForm");
  const purpose = applicationForm.elements.purpose;
  const submitButton = applicationForm.querySelector(".submit-application");
  const readinessHint = applicationForm.querySelector("#applicationReadyHint");
  const updateApplicationReadyState = () => {
    const details = validateStudentFields(applicationForm, false);
    const ready = details.valid && purpose.value.trim().length > 0;
    submitButton.disabled = !ready;
    if (readinessHint) {
      if (ready) readinessHint.textContent = "신청 정보를 모두 입력했어요. 버튼을 눌러 대여 일정을 확인해주세요.";
      else {
        const missing = [];
        if (!details.nameValid) missing.push("이름");
        if (!details.phoneValid) missing.push("전화번호");
        if (!details.emailValid) missing.push("학교 이메일");
        if (!details.studentNumberValid) missing.push("학번");
        if (!purpose.value.trim()) missing.push("이용 목적");
        readinessHint.textContent = `아직 입력이 필요한 항목: ${missing.join(", ")}.`;
      }
    }
  };
  purpose.addEventListener("input", () => { elements.basketBody.querySelector("#purposeCount").textContent = purpose.value.length; updateApplicationReadyState(); });
  purpose.addEventListener("change", updateApplicationReadyState);
  const profile = readStudentProfile();
  if (profile) {
    applicationForm.elements.requesterName.value = profile.name || "";
    applicationForm.elements.studentNumber.value = profile.studentNumber || "";
    applicationForm.elements.requesterEmail.value = profile.email || "";
  }
  [applicationForm.elements.requesterName, applicationForm.elements.requesterPhone, applicationForm.elements.requesterEmail, applicationForm.elements.studentNumber].forEach((field) => {
    field.addEventListener("input", () => { validateStudentFields(applicationForm, true); updateApplicationReadyState(); });
    field.addEventListener("blur", () => { validateStudentFields(applicationForm, true); updateApplicationReadyState(); });
    field.addEventListener("change", () => { validateStudentFields(applicationForm, true); updateApplicationReadyState(); });
  });
  updateApplicationReadyState();
  applicationForm.addEventListener("submit", submitApplication);
}

function openStudentCheck(next = "basket") {
  const form = document.querySelector("#authForm");
  const title = document.querySelector("#authTitle");
  const intro = document.querySelector("#authIntro");
  const submit = form.querySelector("button[type=submit]");
  const isReturn = next === "return";
  const isReviews = next === "reviews";
  const isOperator = next === "operator";
  const nameField = form.elements.requesterName.closest(".field");
  const emailField = form.elements.requesterEmail.closest(".field");
  const passwordField = form.elements.password.closest(".field");
  const loginMode = authMode === "login";
  const signupMode = authMode === "signup";
  const emailOnlyMode = authMode === "resend" || authMode === "reset";
  const recoveryMode = authMode === "recovery";
  const confirmField = document.querySelector("#authPasswordConfirmField");
  nameField.hidden = !signupMode;
  emailField.hidden = !(signupMode || emailOnlyMode);
  passwordField.hidden = emailOnlyMode;
  if (confirmField) confirmField.hidden = !recoveryMode;
  form.elements.requesterName.required = signupMode;
  form.elements.requesterEmail.required = signupMode || emailOnlyMode;
  form.elements.password.required = !emailOnlyMode;
  form.elements.password.autocomplete = recoveryMode ? "new-password" : "current-password";
  form.elements.passwordConfirm.required = recoveryMode;
  title.textContent = isOperator ? "운영자 로그인" : signupMode ? "회원가입" : authMode === "resend" ? "인증 메일 재발송" : authMode === "reset" ? "비밀번호 재설정" : recoveryMode ? "새 비밀번호 설정" : (isReviews ? "학생 리뷰 로그인" : isReturn ? t("returnStudentCheck") : t("rentalStudentCheck"));
  intro.textContent = isOperator ? "학교 학번과 Supabase Auth 비밀번호로 로그인해주세요." : signupMode ? "이름·학번·학교 이메일·비밀번호를 등록해주세요." : authMode === "resend" ? "가입할 때 사용한 학교 이메일을 입력해주세요." : authMode === "reset" ? "가입한 학교 이메일로 비밀번호 재설정 링크를 보내드립니다." : recoveryMode ? "새 비밀번호를 입력하고 확인해주세요." : isReviews ? "학생 로그인 후 장비별 별점과 후기를 볼 수 있어요." : "학번과 비밀번호로 로그인해주세요.";
  submit.textContent = signupMode ? "회원가입" : authMode === "resend" ? "인증 메일 보내기" : authMode === "reset" ? "재설정 메일 보내기" : recoveryMode ? "새 비밀번호 저장" : "로그인";
  const modeToggle = document.querySelector("#authModeToggle");
  if (modeToggle) { modeToggle.textContent = signupMode ? "이미 가입하셨나요? 로그인" : "처음 이용하시나요? 회원가입"; modeToggle.hidden = isOperator || emailOnlyMode || recoveryMode; }
  const supportActions = document.querySelector("#authSupportActions");
  if (supportActions) supportActions.hidden = isOperator || !loginMode;
  passwordField.querySelector("label").firstChild.textContent = "비밀번호 ";
  const labels = form.querySelectorAll("label");
  [t("name"), t("studentNumber"), t("email")].forEach((label, index) => { if (labels[index]) labels[index].firstChild.textContent = label + " "; });
  form.elements.studentNumber.placeholder = state.language === "en" ? "4–20 letters and numbers" : "영문·숫자 4~20자";
  const profile = readStudentProfile();
  if (profile) {
    form.elements.requesterName.value = profile.name || "";
    form.elements.studentNumber.value = profile.studentNumber || "";
    form.elements.requesterEmail.value = profile.email || "";
  }
  elements.authDialog.dataset.next = next;
  openDialog(elements.authDialog);
}

function studentAuthErrorMessage(authError, fallback = "요청을 처리하지 못했습니다. 잠시 후 다시 시도해주세요.") {
  const code = String(authError?.code || authError?.name || "").toLowerCase();
  const message = String(authError?.message || authError?.error_description || authError?.context?.body?.message || authError?.context?.body?.error || "").toLowerCase();
  const detail = `${code} ${message}`;
  if (/over_email_send_rate_limit|email rate limit|rate limit exceeded/.test(detail)) return "이메일 발송 한도에 도달했습니다. 잠시 기다린 뒤 다시 시도해주세요.";
  if (/email_address_invalid|invalid email|email.*invalid/.test(detail)) return "학교 이메일 주소를 확인해주세요. ewhain.net 또는 ewha.ac.kr 주소를 입력할 수 있습니다.";
  if (/student_profiles_student_number_key|student_number.*(duplicate|unique)|duplicate key.*student_number/.test(detail)) return "이미 등록된 학번입니다. 기존 계정으로 로그인하거나 학번을 확인해주세요.";
  if (/student_profiles_email_key|email.*(already|duplicate|unique)|user_already_exists|email_exists/.test(detail)) return "이미 등록된 이메일입니다. 기존 계정으로 로그인하거나 인증 메일 재발송을 이용해주세요.";
  if (/weak_password|password.*(weak|short)|should be at least/.test(detail)) return "비밀번호가 너무 짧거나 안전하지 않습니다. 6자 이상으로 설정해주세요.";
  if (/23505|unique constraint/.test(detail)) return "학번 또는 이메일이 이미 등록되어 있습니다. 입력 정보를 확인하거나 기존 계정으로 로그인해주세요.";
  if (/network|fetch|timeout|failed to fetch/.test(detail)) return "서버에 연결하지 못했습니다. 네트워크를 확인한 뒤 다시 시도해주세요.";
  return fallback;
}

async function submitStudentCheck(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const validation = getStudentValidation();
  const password = String(form.elements.password.value || "");
  const name = validation.validateName(form.elements.requesterName.value);
  const email = validation.validateEmail(form.elements.requesterEmail.value);
  const studentNumber = validation.validateStudentNumber(form.elements.studentNumber.value);
  const error = form.querySelector("#authError");
  error.textContent = "";
  if (authMode === "recovery") {
    const confirmPassword = String(form.elements.passwordConfirm.value || "");
    if (password.length < 6) { error.textContent = "새 비밀번호를 6자 이상 입력해주세요."; return; }
    if (password !== confirmPassword) { error.textContent = "새 비밀번호가 서로 일치하지 않습니다."; return; }
    const adapter = window.BorrowbomSupabase;
    if (!adapter?.isReady()) { error.textContent = "계정 연결을 확인할 수 없습니다. 네트워크 연결 후 다시 시도해주세요."; return; }
    const submit = form.querySelector("button[type=submit]");
    submit.disabled = true;
    let result;
    try { result = await adapter.client.auth.updateUser({ password }); }
    catch (authError) { result = { error: authError }; }
    submit.disabled = false;
    if (result?.error) { error.textContent = studentAuthErrorMessage(result.error, "비밀번호를 변경하지 못했습니다. 재설정 링크가 만료되었는지 확인해주세요."); return; }
    await adapter.client.auth.signOut();
    form.reset();
    authMode = "login";
    openStudentCheck(elements.authDialog.dataset.next || "basket");
    document.querySelector("#authError").textContent = "비밀번호를 변경했습니다. 새 비밀번호로 로그인해주세요.";
    return;
  }
  if (authMode === "resend" || authMode === "reset") {
    if (!email.valid) { error.textContent = email.message; return; }
    const adapter = window.BorrowbomSupabase;
    if (!adapter?.isReady()) { error.textContent = "계정 연결을 확인할 수 없습니다. 네트워크 연결 후 다시 시도해주세요."; return; }
    const submit = form.querySelector("button[type=submit]");
    submit.disabled = true;
    let result;
    try {
      result = authMode === "resend"
        ? await adapter.resendStudentConfirmation(email.value)
        : await adapter.requestStudentPasswordReset(email.value);
    } catch (authError) { result = { error: authError }; }
    submit.disabled = false;
    if (result?.error) { error.textContent = studentAuthErrorMessage(result.error, "메일 요청을 처리하지 못했습니다. 잠시 후 다시 시도해주세요."); return; }
    const completedMode = authMode;
    authMode = "login";
    openStudentCheck(elements.authDialog.dataset.next || "basket");
    document.querySelector("#authError").textContent = completedMode === "resend"
      ? "해당 주소에 미인증 가입이 있으면 인증 메일을 보냈습니다. 받은 편지함과 스팸함을 확인해주세요. 발송 한도에 걸리면 잠시 기다려주세요."
      : "해당 주소에 계정이 있으면 비밀번호 재설정 링크를 보냈습니다. 받은 편지함과 스팸함을 확인해주세요.";
    return;
  }
  const isOperatorLogin = elements.authDialog.dataset.next === "operator";
  const isOperatorAccount = isOperatorLogin || studentNumber.value === operatorStudentNumber;
  const firstError = (authMode === "login" ? [studentNumber, { valid: password.length >= 6, message: "비밀번호를 6자 이상 입력해주세요." }] : [name, studentNumber, email, { valid: password.length >= 6, message: "비밀번호를 6자 이상 입력해주세요." }]).find((result) => !result.valid);
  if (firstError) { error.textContent = firstError.message; return; }
  if (isOperatorAccount) {
    if (authMode !== "login" || studentNumber.value !== operatorStudentNumber) { error.textContent = "운영자 학번 또는 비밀번호를 확인해주세요."; return; }
    const adapter = window.BorrowbomSupabase;
    if (!adapter?.isReady()) { error.textContent = "Supabase Auth 연결을 확인할 수 없습니다. 잠시 후 다시 시도해주세요."; return; }
    const submit = form.querySelector("button[type=submit]");
    submit.disabled = true;
    let signInResult;
    try { signInResult = await adapter.client.auth.signInWithPassword({ email: operatorEmail, password }); }
    catch (_) { submit.disabled = false; error.textContent = "Supabase Auth 연결에 실패했습니다. 네트워크 연결을 확인해주세요."; return; }
    const { data, error: signInError } = signInResult;
    if (signInError || !data?.user) { submit.disabled = false; error.textContent = "운영자 로그인이 되지 않았습니다. Supabase Auth 계정 등록 여부와 비밀번호를 확인해주세요."; return; }
    let verifyResult;
    try { verifyResult = await adapter.client.auth.getUser(); }
    catch (_) { await adapter.client.auth.signOut(); submit.disabled = false; error.textContent = "로그인 권한을 확인하지 못했습니다. 다시 시도해주세요."; return; }
    const { data: verified, error: verifyError } = verifyResult;
    if (verifyError || verified?.user?.app_metadata?.role !== "admin" || verified.user.email?.toLowerCase() !== operatorEmail.toLowerCase()) {
      await adapter.client.auth.signOut();
      submit.disabled = false;
      error.textContent = "로그인은 확인했지만 관리자 권한이 없습니다. 관리자 권한 설정을 확인해주세요.";
      return;
    }
    const profile = { name: verified.user.user_metadata?.full_name || verified.user.user_metadata?.name || operatorName, studentNumber: operatorStudentNumber, email: verified.user.email };
    writeStorage(studentProfileKey, profile);
    renderRentals();
    closeDialog(elements.authDialog);
    submit.disabled = false;
    if (new URLSearchParams(window.location.search).has("admin")) await openOperatorDashboard(profile);
    else window.location.assign("admin.html");
    return;
  }
  const adapter = window.BorrowbomSupabase;
  if (!adapter?.isReady()) { error.textContent = "계정 연결을 확인할 수 없습니다. 네트워크 연결 후 다시 시도해주세요."; return; }
  const submit = form.querySelector("button[type=submit]");
  submit.disabled = true;
  if (authMode === "signup") {
    let result;
    try { result = await adapter.signUpStudent({ name: name.value, studentNumber: studentNumber.value, email: email.value }, password); }
    catch (_) { result = { error: new Error("계정 등록 요청에 실패했습니다.") }; }
    submit.disabled = false;
    if (result?.error) { error.textContent = studentAuthErrorMessage(result.error, "회원가입을 완료하지 못했습니다. 입력한 정보와 서버 상태를 확인한 뒤 다시 시도해주세요."); return; }
    if (result?.data?.session && result.data.user) {
      const user = result.data.user;
      const profile = { name: user.user_metadata?.full_name || name.value, studentNumber: String(user.user_metadata?.student_number || studentNumber.value).toUpperCase(), email: user.email, userId: user.id };
      writeStorage(studentProfileKey, profile);
      renderRentals(); closeDialog(elements.authDialog); await finishStudentLogin(profile);
    } else {
      authMode = "login";
      const next = elements.authDialog.dataset.next || "basket";
      openStudentCheck(next);
      document.querySelector("#authError").textContent = "회원가입 요청이 접수되었습니다. 학교 이메일의 인증 링크를 누른 뒤 학번과 비밀번호로 로그인해주세요.";
    }
    return;
  }
  let loginResult;
  try { loginResult = await adapter.signInStudentByNumber(studentNumber.value, password); }
  catch (_) { loginResult = { error: new Error("로그인 요청에 실패했습니다.") }; }
  if (loginResult?.error || !loginResult?.data?.user) {
    const legacyAccount = readStorage(storageKeys.accounts, []).find((account) => String(account.studentNumber || "").trim().toUpperCase() === studentNumber.value && account.password === password);
    if (legacyAccount && /@(ewhain\.net|ewha\.ac\.kr)$/i.test(String(legacyAccount.email || ""))) {
      let migrationResult;
      try { migrationResult = await adapter.signUpStudent({ name: legacyAccount.name, studentNumber: legacyAccount.studentNumber, email: legacyAccount.email }, password); }
      catch (_) { migrationResult = { error: new Error("계정 연결에 실패했습니다.") }; }
      submit.disabled = false;
      if (!migrationResult?.error) {
        authMode = "login";
        const next = elements.authDialog.dataset.next || "basket";
        openStudentCheck(next);
        document.querySelector("#authError").textContent = "기존 계정을 학교 인증 계정으로 연결했습니다. 학교 이메일 인증 링크를 누른 뒤 다시 로그인해주세요.";
        return;
      }
    }
    submit.disabled = false;
    error.textContent = loginResult?.error?.context?.body?.error || "학번 또는 비밀번호가 일치하지 않습니다. 학교 이메일 인증을 완료했는지도 확인해주세요.";
    return;
  }
  const user = loginResult.data.user;
  const verifiedProfile = loginResult.data.profile;
  const verifiedStudentNumber = String(verifiedProfile?.studentNumber || user.app_metadata?.student_number || "").trim().toUpperCase();
  const verifiedEmail = String(verifiedProfile?.email || user.email || "").trim().toLowerCase();
  if (verifiedStudentNumber !== studentNumber.value || !/@(ewhain\.net|ewha\.ac\.kr)$/.test(verifiedEmail) || verifiedProfile?.userId && verifiedProfile.userId !== user.id) {
    await adapter.client.auth.signOut(); submit.disabled = false;
    error.textContent = "학교 이메일로 등록된 학생 계정을 확인할 수 없습니다."; return;
  }
  const profile = { name: verifiedProfile?.name || user.app_metadata?.full_name || user.user_metadata?.full_name || "학생", studentNumber: verifiedStudentNumber, email: verifiedEmail, userId: user.id };
  writeStorage(studentProfileKey, profile);
  renderRentals();
  submit.disabled = false;
  closeDialog(elements.authDialog);
  await finishStudentLogin(profile);
}

async function finishStudentLogin(profile) {
  await refreshStudentRentalApplications(profile);
  renderRentals();
  if (elements.authDialog.dataset.next === "basket") {
    renderBasket(); openDialog(elements.basketDialog); showToast(`${profile.name}님 안녕하세요. 대여 신청을 시작해주세요.`);
  } else if (elements.authDialog.dataset.next === "return") {
    openReturnWorkspace(profile);
  } else if (elements.authDialog.dataset.next === "wish") {
    openWishDialog();
    showToast(`${profile.name}님 안녕하세요. 희망 장비를 신청해주세요.`);
  } else if (elements.authDialog.dataset.next === "reviews" && pendingReviewEquipmentId) {
    const reviewId = pendingReviewEquipmentId;
    pendingReviewEquipmentId = "";
    openReviewsForItem(reviewId);
    showToast(`${profile.name}님, 장비 후기를 확인해보세요.`);
  } else {
    openEquipmentPicker();
    showToast(`${profile.name}님 안녕하세요. 대여할 장비를 선택해주세요.`);
  }
}

function nextEquipmentCode(category, registrationYear = new Date().getFullYear()) {
  const prefixes = { "카메라": "CAM", "빔프로젝터": "PROJ", "TV 모니터": "TV", "디빅스": "DVD", "브라켓": "BRKT", "HDMI 선": "HDMI" };
  const prefix = prefixes[category] || "ETC";
  const year = String(registrationYear).slice(0, 4);
  const pattern = new RegExp(`^${prefix}-${year}-(\\d+)$`);
  const max = equipment.reduce((highest, item) => {
    const match = String(item.id || "").match(pattern);
    return match ? Math.max(highest, Number(match[1])) : highest;
  }, 0);
  return `${prefix}-${year}-${String(max + 1).padStart(3, "0")}`;
}

function loadQrScannerLibrary() {
  if (window.Html5Qrcode) return Promise.resolve(window.Html5Qrcode);
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/html5-qrcode@2.3.8/html5-qrcode.min.js";
    script.onload = () => resolve(window.Html5Qrcode);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

function findEquipmentByCode(code) {
  const normalized = String(code || "").trim().replace(/^.*#qr=/, "").split(/[?&]/)[0];
  return equipment.find((item) => item.id === normalized || item.assetNo === normalized);
}

async function getAdminQrProfile() {
  const adapter = window.BorrowbomSupabase;
  if (!adapter?.isReady()) return null;
  try {
    const { data, error } = await adapter.client.auth.getUser();
    const user = data?.user;
    if (error || !user || user.app_metadata?.role !== "admin" || user.email?.toLowerCase() !== operatorEmail.toLowerCase()) return null;
    return { name: user.user_metadata?.full_name || user.user_metadata?.name || operatorName, email: user.email };
  } catch (_) { return null; }
}

async function renderAdminQrInspection(item, profile) {
  const adapter = window.BorrowbomSupabase;
  await refreshOperatorApplications(profile);
  const asset = equipment.find((entry) => entry.id === item.id);
  if (qrAdminOperation && (qrAdminOperation.equipmentId !== item.id)) {
    elements.qrResult.innerHTML = `<p class="form-error">신청 장비와 QR 식별번호가 일치하지 않습니다. ${escapeHtml(qrAdminOperation.assetNo || "신청된 장비")} QR을 스캔해주세요.</p>`;
    return;
  }
  const relevant = state.applications.filter((rental) => rental.equipmentId === item.id
    && (rental.requestType || "대여") === "대여"
    && !rental.returnedAt
    && ((rental.checkedOutAt && ["renting", "대여 중", "return_hold", "반납 대기"].includes(rental.status))
      || (!rental.checkedOutAt && ["approved", "승인", "수령 대기", "일부 수령"].includes(rental.status))
      || (!rental.checkedOutAt && ["renting", "대여 중", "return_hold", "반납 대기"].includes(rental.status) && asset?.status === "대여 중")));
  const matches = qrAdminOperation
    ? relevant.filter((rental) => rental.remoteRequestId === qrAdminOperation.requestId && (qrAdminOperation.kind === "return" ? Boolean(rental.checkedOutAt) || asset?.status === "대여 중" : !rental.checkedOutAt))
    : relevant;
  const stateText = asset?.status || item.status || (item.stock > 0 ? "대여 가능" : "대여 중");
  const matchRows = matches.map((rental, index) => {
    const kind = qrAdminOperation?.kind || (rental.checkedOutAt ? "return" : "checkout");
    const label = kind === "return" ? "반납 확인" : "수령 확인";
    const state = kind === "return" ? (rental.returnRequestedAt ? "반납 대기" : "대여 중") : "수령 대기";
    return `<article class="qr-admin-rental"><div><strong>${escapeHtml(rental.requesterName || "-")}</strong><small>${escapeHtml(rental.studentNumber || "-")} · ${escapeHtml(rental.requesterEmail || "-")}</small><small>${escapeHtml(rental.startDate || "-")} ~ ${escapeHtml(rental.endDate || "-")} · ${state}</small></div><button class="primary-button" type="button" data-admin-qr-process="${index}" data-kind="${kind}" data-request="${escapeHtml(rental.remoteRequestId || "")}">${label}</button></article>`;
  }).join("");
  elements.qrResult.innerHTML = `<section class="qr-admin-inspection"><strong>${escapeHtml(item.name)}</strong><span>식별번호 ${escapeHtml(item.assetNo || item.id)} · 현재 상태 ${escapeHtml(stateText)}</span>${matches.length ? `<h3>${matches.length > 1 ? "관련 대여 신청을 선택하세요" : "승인된 대여 신청"}</h3><div class="qr-admin-rentals">${matchRows}</div>` : `<p class="qr-admin-empty">현재 이 장비에 처리할 승인 대여 또는 반납 내역이 없습니다.</p>`}</section>`;
  elements.qrResult.querySelectorAll("[data-admin-qr-process]").forEach((button) => button.addEventListener("click", async () => {
    const rental = matches[Number(button.dataset.adminQrProcess)];
    if (!rental || !adapter?.isReady()) { showToast("Supabase 연결을 확인해주세요."); return; }
    const kind = button.dataset.kind;
    const requestId = kind === "return" ? (rental.sourceRequestId || rental.remoteRequestId) : rental.remoteRequestId;
    if (!requestId) { showToast("연결된 신청 ID를 찾을 수 없습니다."); return; }
    button.disabled = true;
    const result = kind === "return"
      ? await adapter.completeRentalItemReturns(requestId, [item.id])
      : await adapter.checkoutRentalItems(requestId, [item.id]);
    const outcome = result?.data?.results?.find((entry) => entry.equipment_id === item.id);
    if (result?.error || !outcome?.ok) {
      button.disabled = false;
      const reason = outcome?.reason || result?.error?.message || "처리에 실패했습니다.";
      elements.qrResult.insertAdjacentHTML("beforeend", `<p class="form-error">${escapeHtml(reason)}</p>`);
      return;
    }
    await adapter.createAdminActivity({ actorEmail: profile.email, action: kind === "return" ? "QR 반납 처리" : "QR 수령 처리", subject: `${rental.requesterName || ""} · ${item.name} (${item.assetNo || ""})`, reason: kind === "return" ? "관리자 QR 실물 반납 확인" : "관리자 QR 실물 수령 확인", equipmentId: item.id, requestId });
    await refreshOperatorApplications(profile);
    await initializeSupabaseEquipment();
    await refreshRentalAvailability();
    renderRentals();
    let nextPickup = null;
    let nextReturn = null;
    if (kind === "checkout") {
      const today = toLocalIso(new Date());
      nextPickup = state.applications
        .filter((entry) => (entry.requestType || "대여") === "대여" && entry.remoteRequestId && !entry.checkedOutAt && !entry.returnedAt && ["approved", "승인", "수령 대기"].includes(entry.status) && entry.startDate <= today)
        .sort((a, b) => {
          const aSameRequest = a.remoteRequestId === rental.remoteRequestId ? 0 : 1;
          const bSameRequest = b.remoteRequestId === rental.remoteRequestId ? 0 : 1;
          return aSameRequest - bSameRequest || String(a.startDate || "").localeCompare(String(b.startDate || "")) || String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
        })[0] || null;
    } else {
      nextReturn = state.applications
        .filter((entry) => (entry.requestType || "대여") === "대여" && entry.remoteRequestId && entry.checkedOutAt && !entry.returnedAt && ["renting", "return_hold", "대여 중", "반납 대기"].includes(entry.status))
        .sort((a, b) => {
          const aSameRequest = a.remoteRequestId === rental.remoteRequestId ? 0 : 1;
          const bSameRequest = b.remoteRequestId === rental.remoteRequestId ? 0 : 1;
          return aSameRequest - bSameRequest || String(a.endDate || "").localeCompare(String(b.endDate || "")) || String(a.createdAt || "").localeCompare(String(b.createdAt || ""));
        })[0] || null;
    }
    const nextOperation = kind === "return" ? nextReturn : nextPickup;
    qrAdminOperation = nextOperation
      ? { kind, requestId: nextOperation.remoteRequestId, equipmentId: nextOperation.equipmentId, assetNo: nextOperation.assetNo, requesterName: nextOperation.requesterName }
      : null;
    const nextInstruction = kind === "return"
      ? `${nextReturn ? `<p class="qr-admin-next-step">다음 반납 장비: <strong>${escapeHtml(nextReturn.requesterName || "-")}</strong><br/>${escapeHtml(nextReturn.name || "장비")} · 식별번호 ${escapeHtml(nextReturn.assetNo || "미등록")}</p>` : `<p class="qr-admin-empty">다음 반납 장비를 스캔할 수 있습니다.</p>`}<button class="primary-button" type="button" data-admin-qr-next>다음 QR 스캔</button>`
      : nextPickup
      ? `<p class="qr-admin-next-step">다음 대여자: <strong>${escapeHtml(nextPickup.requesterName || "-")}</strong><br/>다음 장비: <strong>${escapeHtml(nextPickup.name || "장비")}</strong> · 식별번호 ${escapeHtml(nextPickup.assetNo || "미등록")}</p><button class="primary-button" type="button" data-admin-qr-next>다음 대여자 QR 스캔</button>`
      : `<p class="qr-admin-empty">현재 수령 처리할 다음 대여자가 없습니다.</p><button class="secondary-button" type="button" data-admin-qr-next>닫기</button>`;
    elements.qrResult.innerHTML = `<section class="qr-admin-inspection"><strong>${escapeHtml(item.name)}</strong><span>식별번호 ${escapeHtml(item.assetNo || item.id)} · ${kind === "return" ? "반납 완료" : "대여 중"}</span><p>${kind === "return" ? "반납 시각과 처리 관리자 정보를 저장했습니다." : "실제 출고 시각과 처리 관리자 정보를 저장했습니다."}</p>${nextInstruction}</section>`;
    elements.qrResult.querySelector("[data-admin-qr-next]")?.addEventListener("click", () => {
      void openQrDialog();
    });
    showToast(kind === "return" ? "장비 반납을 완료했습니다." : "장비 수령을 완료했습니다.");
  }));
}

async function renderQrResult(item) {
  if (!item) {
    elements.qrResult.innerHTML = `<p class="form-error">장비 식별코드를 찾을 수 없습니다.</p>`;
    return;
  }
  const adminProfile = await getAdminQrProfile();
  if (adminProfile) {
    state.adminVerified = true;
    state.adminProfile = adminProfile;
    await renderAdminQrInspection(item, adminProfile);
    return;
  }
  if (qrAdminOperation && state.adminVerified && state.adminProfile) {
    await renderAdminQrInspection(item, state.adminProfile);
    return;
  }
  if (qrAdminOperation) {
    elements.qrResult.innerHTML = `<p class="form-error">관리자 로그인 확인이 만료되었습니다. 관리자 계정으로 다시 로그인한 뒤 QR 수령을 진행해주세요.</p>`;
    return;
  }
  if (qrAutoAdd) {
    if (qrHandled) return;
    if (item.stock === 0) { elements.qrResult.innerHTML = `<p class="form-error">${escapeHtml(item.assetNo || "이 장비")}은 현재 대여할 수 없습니다. 예약은 장비 상세에서 신청해주세요.</p>`; return; }
    qrHandled = true;
    const alreadyAdded = state.cart.some((entry) => entry.equipmentId === item.id);
    if (!alreadyAdded) {
      const pickup = new Date();
      if (pickup.getHours() >= 17) pickup.setDate(pickup.getDate() + 1);
      while ([0, 6].includes(pickup.getDay()) || holidayName(toLocalIso(pickup))) pickup.setDate(pickup.getDate() + 1);
      const startDate = toLocalIso(pickup);
      state.cart.push({ equipmentId: item.id, assetNo: item.assetNo || "", name: item.name, startDate, endDate: startDate });
      writeStorage(storageKeys.cart, state.cart);
    }
    updateBasketCount();
    const shouldReturnToPicker = elements.qrDialog.dataset.returnPicker === "true";
    closeDialog(elements.qrDialog);
    if (shouldReturnToPicker) openEquipmentPicker();
    else if (readStudentProfile()) { renderBasket(); openDialog(elements.basketDialog); }
    else openStudentCheck("basket");
    showToast(alreadyAdded ? `${item.assetNo || item.name}은 이미 바구니에 있습니다.` : `${item.assetNo || item.name}을 바구니에 담았습니다. 대여 일정은 바구니에서 변경할 수 있어요.`);
    return;
  }
  if (qrReturning) {
    const match = returnHistory.find((entry) => String(entry.equipmentId) === String(item.id) || String(entry.assetNo || "") === String(item.assetNo || item.id));
    if (!match) {
      elements.qrResult.innerHTML = `<div class="qr-result-card"><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.assetNo || item.id)} · 현재 로그인한 계정의 반납 가능 목록에 없습니다.</span><p class="form-error">반납할 장비 QR을 스캔해주세요.</p></div>`;
      return;
    }
    if (!returnSelectedIds.includes(match.equipmentId)) returnSelectedIds.push(match.equipmentId);
    qrReturning = false;
    closeDialog(elements.qrDialog);
    renderReturn(returnHistory, returnProfile || readStudentProfile() || {}, returnSelectedIds);
    openDialog(elements.returnDialog);
    showToast(`${match.assetNo || match.name} 장비를 반납 목록에서 선택했어요.`, { centered: true });
    return;
  }
  scannedEquipmentId = item.id;
  if (operatorReturnName) {
    const matchingRental = state.applications.find((rental) => (rental.requestType || "대여") === "대여" && rental.requesterName === operatorReturnName && rental.equipmentId === item.id && !["returned", "rejected"].includes(rental.status));
    elements.qrResult.innerHTML = `<div class="qr-result-card"><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.assetNo || "")} · 반납자 ${escapeHtml(operatorReturnName)}</span>${matchingRental ? `<button class="primary-button operator-return-confirm" type="button">이 장비 반납 완료 처리</button>` : `<p class="form-error">검색한 대여자의 진행 중인 대여 내역에서 이 장비를 찾을 수 없습니다.</p>`}</div>`;
    elements.qrResult.querySelector(".operator-return-confirm")?.addEventListener("click", () => {
      matchingRental.status = "returned";
      writeStorage(storageKeys.applications, state.applications);
      showToast(`${operatorReturnName}님의 ${item.assetNo || "장비"} 반납이 완료되었습니다.`);
      operatorReturnName = "";
      closeDialog(elements.qrDialog);
      openOperatorDashboard(readStudentProfile());
    });
    return;
  }
  elements.qrResult.innerHTML = `<div class="qr-result-card"><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.assetNo || "")} · ${item.stock > 0 ? "대여 가능" : "현재 대여 중"}</span><div class="qr-result-actions"><button class="primary-button qr-borrow-action" type="button" ${item.stock === 0 ? "disabled" : ""}>대여 페이지에 추가</button><button class="secondary-button qr-return-action" type="button">반납 페이지 열기</button></div></div>`;
  elements.qrResult.querySelector(".qr-borrow-action")?.addEventListener("click", () => {
    const today = toLocalIso(new Date());
    const tomorrow = toLocalIso(addDays(new Date(), 1));
    const entry = { equipmentId: item.id, assetNo: item.assetNo || item.id, name: item.name, startDate: today, endDate: tomorrow };
    state.cart = [...state.cart.filter((existing) => existing.equipmentId !== item.id), entry];
    writeStorage(storageKeys.cart, state.cart); updateBasketCount(); closeDialog(elements.qrDialog);
    if (!readStudentProfile()) openStudentCheck("basket"); else { renderBasket(); openDialog(elements.basketDialog); }
  });
  elements.qrResult.querySelector(".qr-return-action")?.addEventListener("click", () => { closeDialog(elements.qrDialog); openStudentCheck("return"); });
}

async function openQrDialog() {
  qrHandled = false;
  document.querySelector(".qr-intro").textContent = qrAutoAdd ? "QR을 스캔하거나 사진을 올리면 장비가 대여 바구니에 바로 담깁니다. 일정은 바구니에서 변경할 수 있어요." : qrAdminOperation?.kind === "checkout" ? `다음 수령 대상: ${qrAdminOperation.requesterName || "대여자"} · ${qrAdminOperation.assetNo || "장비 QR"}` : qrAdminOperation?.kind === "return" ? `다음 반납 대상: ${qrAdminOperation.requesterName || "대여자"} · ${qrAdminOperation.assetNo || "장비 QR"}` : "장비의 QR을 스캔하거나 QR 사진을 선택해 대여·반납할 장비를 확인하세요.";
  document.querySelector("#qrPhotoInput").value = "";
  openDialog(elements.qrDialog);
  elements.qrResult.innerHTML = "";
  elements.qrManualCode.value = "";
  elements.qrReader.innerHTML = `<p class="qr-camera-fallback">카메라 권한을 확인하는 중…</p>`;
  try {
    if (!window.isSecureContext || !navigator.mediaDevices?.getUserMedia) throw new Error("SECURE_CAMERA_UNAVAILABLE");
    const Scanner = await loadQrScannerLibrary();
    if (!elements.qrDialog.open) return;
    elements.qrReader.innerHTML = "";
    qrScanner = new Scanner("qrReader", { verbose: false });
    const cameras = await Scanner.getCameras();
    if (!cameras?.length) throw new DOMException("No camera found", "NotFoundError");
    const preferredCamera = cameras.find((camera) => /back|rear|environment|후면|뒤/i.test(camera.label || "")) || cameras[0];
    if (!elements.qrDialog.open || qrDecodeBusy || qrHandled) return;
    await qrScanner.start(preferredCamera.id, { fps: 10, qrbox: { width: 200, height: 200 } }, async (decodedText) => {
      if (qrDecodeBusy || qrHandled) return;
      qrDecodeBusy = true;
      try { await qrScanner.stop(); } catch (_) {}
      await equipmentInitialization;
      await renderQrResult(findEquipmentByCode(decodedText));
      qrDecodeBusy = false;
    }, () => {});
  } catch (error) {
    const errorName = error?.name || "UnknownError";
    const message = errorName === "NotAllowedError"
      ? "카메라 권한이 거부되었습니다. 브라우저 주소창의 카메라 권한을 허용한 뒤 다시 시도해주세요."
      : errorName === "NotFoundError"
        ? "사용 가능한 카메라를 찾지 못했습니다. 휴대폰 카메라가 연결되어 있는지 확인해주세요."
        : `카메라를 시작하지 못했습니다(${errorName}). HTTPS 접속과 카메라 권한을 확인하거나 아래에 식별코드를 직접 입력해주세요.`;
    elements.qrReader.innerHTML = `<p class="qr-camera-fallback">${message}</p>`;
  }
}

async function scanQrPhoto(event) {
  const file = event.target.files?.[0];
  if (!file || qrDecodeBusy) return;
  qrDecodeBusy = true;
  elements.qrResult.innerHTML = '<p>QR 사진을 확인하는 중입니다.</p>';
  try {
    if (qrScanner?.isScanning) await qrScanner.stop();
    const Scanner = await loadQrScannerLibrary();
    if (!qrScanner) { elements.qrReader.innerHTML = ""; qrScanner = new Scanner("qrReader", { verbose: false }); }
    const result = await qrScanner.scanFileV2(file, true);
    await equipmentInitialization;
    await renderQrResult(findEquipmentByCode(result.decodedText));
  } catch (_) { elements.qrResult.innerHTML = '<p class="form-error">사진에서 QR을 찾지 못했습니다. QR 전체가 선명하게 보이는 사진을 선택하거나 식별번호를 입력해주세요.</p>'; }
  finally { qrDecodeBusy = false; event.target.value = ""; }
}

async function openOperatorDashboard(profile) {
  state.adminVerified = false;
  state.adminProfile = null;
  if (!new URLSearchParams(window.location.search).has("admin")) {
    window.location.assign("admin.html");
    return;
  }
  const adapter = window.BorrowbomSupabase;
  if (!adapter?.isReady()) { authMode = "login"; openStudentCheck("operator"); return; }
  const { data, error } = await adapter.client.auth.getUser();
  const authUser = data?.user;
  if (error || !authUser || authUser.app_metadata?.role !== "admin" || authUser.email?.toLowerCase() !== operatorEmail.toLowerCase()) {
    authMode = "login";
    openStudentCheck("operator");
    return;
  }
  profile = { name: authUser.user_metadata?.full_name || authUser.user_metadata?.name || profile?.name || operatorName, studentNumber: operatorStudentNumber, email: authUser.email };
  state.adminVerified = true;
  state.adminProfile = profile;
  state.applications = readStorage(storageKeys.applications, state.applications);
  renderOperatorDashboard(profile);
  openDialog(elements.operatorDialog);
  refreshOperatorApplications(profile);
  refreshOperatorWishes(profile);
}

async function bootstrapAdminPage() {
  await equipmentInitialization;
  const adapter = window.BorrowbomSupabase;
  if (adapter?.isReady()) {
    const { data, error } = await adapter.client.auth.getUser();
    const user = data?.user;
    if (!error && user?.app_metadata?.role === "admin" && user.email?.toLowerCase() === operatorEmail.toLowerCase()) {
      await openOperatorDashboard({ name: user.user_metadata?.full_name || user.user_metadata?.name || operatorName, studentNumber: operatorStudentNumber, email: user.email });
      return;
    }
    if (user) await adapter.client.auth.signOut();
  }
  window.top.location.replace(new URL("index.html", window.location.href).href);
}

async function refreshOperatorWishes(profile) {
  state.operatorWishes = null;
  state.operatorWishesError = "";
  await equipmentInitialization;
  const adapter = window.BorrowbomSupabase;
  if (!adapter?.isReady()) state.operatorWishesError = "희망 장비 목록을 불러오지 못했습니다. Supabase 연결을 확인해주세요.";
  else {
    try {
      const result = await adapter.listEquipmentWishes();
      if (result.error || !Array.isArray(result.data)) state.operatorWishesError = "희망 장비 목록을 불러오지 못했습니다. 잠시 후 다시 열어주세요.";
      else state.operatorWishes = result.data;
    } catch (_) { state.operatorWishesError = "희망 장비 목록을 불러오지 못했습니다. 잠시 후 다시 열어주세요."; }
  }
  if (document.body.contains(elements.operatorDialog) && elements.operatorDialog.open) renderOperatorDashboard(profile);
}

async function refreshOperatorApplications(profile) {
  const adapter = window.BorrowbomSupabase;
  if (!adapter || !adapter.isReady()) return;
  const result = await adapter.listMyRentalRequests();
  if (result.error || !Array.isArray(result.data)) return;
  const remoteApplications = result.data.flatMap((request) => (request.rental_request_items || []).map((item) => {
    const linkedItem = equipment.find((entry) => entry.id === item.equipment_id);
    const parentStatus = normalizeRentalStatus(request.status);
    const activeParent = ["renting", "return_hold"].includes(parentStatus);
    const legacyCheckedOut = activeParent && !item.checked_out_at && linkedItem?.status === "대여 중";
    const remoteStatus = item.returned_at ? "returned" : item.return_requested_at ? "return_hold" : item.checked_out_at || legacyCheckedOut ? "renting" : (linkedItem?.status === "승인 후 수령 대기" && activeParent ? "approved" : parentStatus);
    return { id: `REMOTE-${request.id}-${item.equipment_id}`, remoteRequestId: request.id, sourceRequestId: request.source_request_id, equipmentId: item.equipment_id, assetNo: item.asset_no_snapshot, name: item.equipment_name_snapshot, category: linkedItem?.category || "", symbol: linkedItem ? symbolForCategory(linkedItem.category) : "", color: linkedItem?.color || "#e8f1ec", requesterName: request.requester_name, requesterPhone: request.requester_phone, requesterEmail: request.requester_email, studentNumber: request.student_number, purpose: request.purpose, startDate: request.start_date, endDate: request.end_date, location: linkedItem?.location || "309호", status: remoteStatus, requestStatus: request.status, requestType: request.request_type || "대여", returnComponents: linkedItem?.components || [], checkedOutAt: item.checked_out_at, checkedOutBy: item.checked_out_by, returnRequestedAt: item.return_requested_at, returnedAt: item.returned_at, returnedBy: item.returned_by, returnReviewStatus: item.processing_note && !item.returned_at ? "return_hold" : "", returnReviewReason: item.processing_note || "", reviewReason: request.note || "", createdAt: request.created_at };
  }));
  const remoteKeys = new Set();
  remoteApplications.forEach((remote) => {
    const key = `${remote.remoteRequestId}:${remote.equipmentId}`;
    remoteKeys.add(key);
    const local = state.applications.find((entry) => entry.remoteRequestId === remote.remoteRequestId && entry.equipmentId === remote.equipmentId);
    if (local) Object.assign(local, remote);
  });
  state.applications = [...remoteApplications, ...state.applications.filter((entry) => !entry.remoteRequestId || !remoteKeys.has(`${entry.remoteRequestId}:${entry.equipmentId}`))];
  writeStorage(storageKeys.applications, state.applications);
  if (document.body.contains(elements.operatorDialog)) renderOperatorDashboard(profile);
}

async function refreshStudentRentalApplications(profile) {
  const adapter = window.BorrowbomSupabase;
  if (!profile || !adapter?.isReady()) return false;
  const result = await adapter.listStudentRentalRequests(profile, []);
  if (result.error || !Array.isArray(result.data)) return false;
  const newlyApproved = new Set();
  const remoteIds = new Set(result.data.map((request) => String(request.id)));
  const profileMatches = (entry) =>
    String(entry.requesterEmail || "").trim().toLowerCase() === String(profile.email || "").trim().toLowerCase()
    && String(entry.studentNumber || "").trim().toUpperCase() === String(profile.studentNumber || "").trim().toUpperCase();
  result.data.forEach((request) => {
    (request.rental_request_items || []).forEach((item) => {
      const linkedItem = equipment.find((entry) => entry.id === item.equipment_id);
      const parentStatus = normalizeRentalStatus(request.status);
      const activeParent = ["renting", "return_hold"].includes(parentStatus);
      const legacyCheckedOut = activeParent && !item.checked_out_at && linkedItem?.status === "대여 중";
      const status = item.returned_at ? "returned" : item.return_requested_at ? "return_hold" : item.checked_out_at || legacyCheckedOut ? "renting" : (linkedItem?.status === "승인 후 수령 대기" && activeParent ? "approved" : parentStatus);
      const remoteRental = {
        id: `REMOTE-${request.id}-${item.equipment_id}`,
        remoteRequestId: request.id,
        equipmentId: item.equipment_id,
        assetNo: item.asset_no_snapshot,
        name: item.equipment_name_snapshot,
        category: linkedItem?.category || "",
        symbol: linkedItem ? symbolForCategory(linkedItem.category) : "",
        color: linkedItem?.color || "#e8f1ec",
        requesterName: profile.name,
        requesterPhone: profile.phone || "",
        requesterEmail: profile.email,
        studentNumber: profile.studentNumber,
        purpose: request.purpose,
        startDate: request.start_date,
        endDate: request.end_date,
        location: linkedItem?.location || "309호",
        status,
        checkedOutAt: item.checked_out_at,
        checkedOutBy: item.checked_out_by,
        returnRequestedAt: item.return_requested_at,
        returnedAt: item.returned_at,
        returnedBy: item.returned_by,
        returnReviewStatus: item.processing_note && !item.returned_at ? "return_hold" : "",
        returnReviewReason: item.processing_note || "",
        requestType: request.request_type || "대여",
        requestStatus: request.status,
        createdAt: request.created_at
      };
      const existing = state.applications.find((entry) => entry.remoteRequestId === request.id && entry.equipmentId === item.equipment_id);
      if (existing) {
        if (existing.status !== "approved" && status === "approved") newlyApproved.add(request.id);
        Object.assign(existing, remoteRental);
      }
      else state.applications.unshift(remoteRental);
    });
  });
  // Auth-backed rows are authoritative across devices. Keep unrelated and
  // still-local legacy entries, while removing stale cached rows for requests
  // that no longer exist for this signed-in student.
  state.applications = state.applications.filter((entry) => !entry.remoteRequestId || !profileMatches(entry) || remoteIds.has(String(entry.remoteRequestId)));
  writeStorage(storageKeys.applications, state.applications);
  if (newlyApproved.size) showToast(newlyApproved.size === 1 ? "운영자가 대여 신청을 승인했어요." : `대여 신청 ${newlyApproved.size}건이 승인되었어요.`, { centered: true });
  return true;
}

function compressEquipmentPhoto(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("사진을 읽지 못했습니다."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(new Error("사진 형식을 확인해주세요."));
      image.onload = () => {
        const scale = Math.min(1, 1280 / Math.max(image.naturalWidth, image.naturalHeight));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
        canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      image.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

function bindAdminPickupBulkActions(profile) {
  const root = elements.operatorBody;
  const all = root.querySelector("[data-pickup-select-all]");
  const button = root.querySelector("[data-pickup-checkout-selected]");
  const count = root.querySelector("[data-pickup-selected-count]");
  const boxes = [...root.querySelectorAll("[data-pickup-item]")];
  if (!all || !button) return;
  const update = () => {
    const selected = boxes.filter((box) => box.checked).length;
    if (count) count.textContent = String(selected);
    button.disabled = selected === 0;
    all.checked = boxes.length > 0 && boxes.every((box) => box.checked);
    all.indeterminate = selected > 0 && selected < boxes.length;
  };
  all.addEventListener("change", () => { boxes.forEach((box) => { box.checked = all.checked; }); update(); });
  boxes.forEach((box) => box.addEventListener("change", update));
  update();
  button.addEventListener("click", async () => {
    const selected = boxes.filter((box) => box.checked).map((box) => state.applications.find((item) => item.id === box.value)).filter(Boolean);
    if (!selected.length) return;
    const adapter = window.BorrowbomSupabase;
    if (!adapter?.isReady()) { showToast("Supabase 관리자 연결을 확인해주세요."); return; }
    const groups = new Map();
    selected.forEach((item) => {
      if (!item.remoteRequestId) return;
      if (!groups.has(item.remoteRequestId)) groups.set(item.remoteRequestId, []);
      groups.get(item.remoteRequestId).push(item);
    });
    if (!groups.size) { showToast("승인된 수령 신청을 찾을 수 없습니다."); return; }
    button.disabled = true;
    button.textContent = "수령 처리 중…";
    let completed = 0;
    let failed = selected.length - [...groups.values()].flat().length;
    for (const [requestId, items] of groups) {
      let result;
      try { result = await adapter.checkoutRentalItems(requestId, items.map((item) => item.equipmentId)); }
      catch (_) { failed += items.length; continue; }
      if (result?.error) { failed += items.length; continue; }
      const outcomes = result?.data?.results || [];
      for (const item of items) {
        const outcome = outcomes.find((entry) => entry.equipment_id === item.equipmentId);
        if (outcome?.ok) {
          completed += 1;
          try { await adapter.createAdminActivity({ actorEmail: profile.email, action: "목록 일괄 수령 처리", subject: `${item.requesterName || ""} · ${item.name} (${item.assetNo || ""})`, reason: "관리자 수령 예정 목록에서 선택 처리", equipmentId: item.equipmentId, requestId }); } catch (_) {}
        } else failed += 1;
      }
    }
    await refreshOperatorApplications(profile);
    await initializeSupabaseEquipment();
    await refreshRentalAvailability();
    renderRentals();
    renderOperatorDashboard(profile);
    showToast(failed ? `${completed}개 수령 처리, ${failed}개는 처리되지 않았습니다.` : `${completed}개 장비의 수령 처리를 완료했습니다.`);
  });
}

function renderOperatorDashboard(profile) {
  const applications = state.applications;
  const categoryOptions = ["카메라", "빔프로젝터", "TV 모니터", "디빅스", "브라켓", "HDMI 선"].map((category) => `<option value="${category}">${category}</option>`).join("");
  const statusLabels = { applied: "승인 대기", 신청: "승인 대기", approved: "승인 후 수령 대기", 승인: "승인 후 수령 대기", renting: "대여 중", "대여 중": "대여 중", rejected: "거절", returned: "반납 완료" };
  const today = toLocalIso(new Date());
  const isOverdue = (application) => (application.requestType || "대여") === "대여" && application.endDate && application.endDate < today && ["renting", "대여 중"].includes(application.status);
  const formatRequestTime = (application) => { const date = new Date(application.createdAt); return Number.isNaN(date.getTime()) ? "-" : date.toLocaleString("ko-KR", { dateStyle: "short", timeStyle: "short" }); };
  const pendingApplications = applications.filter((application) => (application.requestType || "대여") === "대여" && ["applied", "신청"].includes(application.status));
  const pendingPickup = applications.filter((item) => ["approved", "승인"].includes(item.status) && !item.checkedOutAt && (item.requestType || "대여") === "대여");
  const todayPickup = pendingPickup.filter((item) => item.startDate === today);
  const todayReturn = applications.filter((item) => ["renting", "대여 중"].includes(item.status) && item.endDate === today);
  const overdueItems = applications.filter(isOverdue);
  const currentlyRented = applications.filter((item) => ["renting", "대여 중"].includes(item.status) && !isOverdue(item));
  const groupRequests = (rows, type) => {
    const groups = new Map();
    rows.forEach((row) => {
      const identity = row.remoteRequestId ? `remote:${row.remoteRequestId}` : `${row.requesterEmail || row.studentNumber || row.requesterName || "unknown"}:${row.createdAt || ""}:${row.startDate || ""}:${row.endDate || ""}:${type}`;
      if (!groups.has(identity)) groups.set(identity, []);
      groups.get(identity).push(row);
    });
    return [...groups.entries()].map(([key, items]) => ({ key, items }));
  };
  const approvalGroups = groupRequests(pendingApplications, "대여");
  const pickupGroups = groupRequests(pendingPickup, "수령");
  const approvalCards = approvalGroups.length ? approvalGroups.map(({ key, items }) => `<article class="approval-person-group"><header class="approval-person-heading"><div><strong>${escapeHtml(items[0].requesterName || "-")}님의 대여 신청</strong><span>${escapeHtml(items[0].studentNumber || "-")} · ${escapeHtml(items[0].requesterEmail || "-")}</span><small>${escapeHtml(items[0].startDate || "-")} ~ ${escapeHtml(items[0].endDate || "-")} · 장비 ${items.length}개</small></div><div class="approval-actions"><button class="secondary-button" type="button" data-approve-selected="${escapeHtml(key)}">선택 승인</button><button class="primary-button" type="button" data-approve-group="${escapeHtml(key)}">이 신청 전체 승인</button></div></header><div class="approval-group-items">${items.map((application) => `<article class="approval-card approval-equipment-row"><label class="approval-equipment-select"><input type="checkbox" data-approval-item="${escapeHtml(key)}" value="${escapeHtml(application.id)}" checked /><span><strong>${escapeHtml(application.name || "-")}</strong><small>${escapeHtml(application.assetNo || "식별번호 미등록")}</small></span></label><div class="approval-actions"><button class="secondary-button" type="button" data-approve-id="${escapeHtml(application.id)}">승인</button><button class="secondary-button" type="button" data-reject-id="${escapeHtml(application.id)}">거절</button></div></article>`).join("")}</div></article>`).join("") : `<p class="approval-empty">현재 승인 대기 중인 대여 신청이 없습니다.</p>`;
  const extensionRequests = readStorage(storageKeys.extensions, []);
  const pendingExtensions = extensionRequests.filter((request) => request.status === "pending");
  const extensionGroups = groupRequests(pendingExtensions, "연장");
  const extensionCards = extensionGroups.length ? extensionGroups.map(({ key, items }) => `<article class="approval-person-group"><header class="approval-person-heading"><div><strong>${escapeHtml(items[0].requesterName || "-")}님의 연장 신청</strong><span>${escapeHtml(items[0].studentNumber || "-")} · ${escapeHtml(items[0].requesterEmail || "-")}</span><small>요청 장비 ${items.length}개</small></div><button class="primary-button" type="button" data-extension-approve-group="${escapeHtml(key)}">이 신청 전체 승인</button></header><div class="approval-group-items">${items.map((request) => `<article class="approval-card approval-equipment-row"><label class="approval-equipment-select"><input type="checkbox" data-extension-item="${escapeHtml(key)}" value="${escapeHtml(request.id)}" checked /><span><strong>${escapeHtml(request.equipmentName || "-")}</strong><small>${escapeHtml(request.assetNo || "")} · ${escapeHtml(request.currentEndDate)} → ${escapeHtml(request.requestedEndDate)} · ${escapeHtml(request.reason || "사유 없음")}</small></span></label><div class="approval-actions"><button class="secondary-button" type="button" data-extension-approve="${escapeHtml(request.id)}">승인</button><button class="secondary-button" type="button" data-extension-reject="${escapeHtml(request.id)}">거절</button></div></article>`).join("")}</div></article>`).join("") : `<p class="approval-empty">현재 연장 신청이 없습니다.</p>`;
  const inventoryCategories = ["전체", ...new Set(equipment.map((item) => item.category).filter(Boolean))];
  const isLocalAsset = (id) => readStorage(storageKeys.operatorEquipment, []).some((entry) => entry.id === id);
  const inventoryRows = equipment.map((item) => `<article class="inventory-status-row" data-inventory-category="${escapeHtml(item.category || "기타")}" data-inventory-row="${escapeHtml(item.id)}"><span><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.assetNo || "식별번호 미등록")}</small></span><select aria-label="${escapeHtml(item.name)} 상태" data-equipment-status="${escapeHtml(item.id)}">${["대여 가능", "승인 후 수령 대기", "대여 중", "파손·수리", "분실", "보관", "폐기"].map((status) => `<option value="${status}" ${(item.status || (item.stock > 0 ? "대여 가능" : "대여 중")) === status ? "selected" : ""}>${status}</option>`).join("")}</select><input data-status-reason="${escapeHtml(item.id)}" placeholder="상태 변경 사유" aria-label="상태 변경 사유" /><details class="asset-edit"><summary>정보 수정</summary><div class="asset-edit-fields"><label>장비명<input data-asset-name value="${escapeHtml(item.modelName || item.name)}"></label><label>사양<input data-asset-spec value="${escapeHtml(item.spec || item.description || "")}"></label><label>구성품<input data-asset-components value="${escapeHtml((item.components || []).join(", "))}"></label><label>사진 업로드<input data-asset-photo type="file" accept="image/*"></label><label>파손/점검 기록<textarea data-asset-damage placeholder="점검 및 파손 내용을 기록">${escapeHtml(item.damageHistory || "")}</textarea></label><button type="button" data-save-asset="${escapeHtml(item.id)}">정보 저장</button></div></details></article>`).join("");
  const borrowerRows = applications.length ? applications.map((application) => `<tr class="${isOverdue(application) ? "overdue" : ""}"><td>${escapeHtml(application.requesterName || "-")}</td><td>${escapeHtml(application.requesterEmail || "-")}</td><td>${escapeHtml(application.studentNumber || "-")}</td><td>${escapeHtml(application.name || "-")}</td><td>${escapeHtml(application.startDate || "-")} ~ ${escapeHtml(application.endDate || "-")}</td><td>${escapeHtml(formatRequestTime(application))}</td><td>${isOverdue(application) ? "연체" : escapeHtml(statusLabels[application.status] || application.status || "신청")}</td></tr>`).join("") : `<tr><td colspan="7">현재 대여 신청이 없습니다.</td></tr>`;
  const activeRentals = applications.filter((application) => (application.requestType || "대여") === "대여" && ["renting", "대여 중", "return_hold", "반납 확인 대기"].includes(application.status) && !application.returnedAt);
  const pendingReturnApplications = activeRentals.map((application) => {
    const returnRequest = applications.find((entry) => (entry.requestType || "대여") === "반납" && entry.sourceRequestId === application.remoteRequestId && entry.equipmentId === application.equipmentId && !["returned", "반납 완료"].includes(entry.status));
    return { ...application, returnRequestRemoteId: returnRequest?.remoteRequestId || null, returnRequested: Boolean(application.returnRequestedAt || returnRequest) };
  });
  const pendingReturnApprovalCount = pendingReturnApplications.filter((application) => application.returnRequested).length;
  const returnGroups = groupRequests(pendingReturnApplications, "반납");
  const returnApprovalCards = returnGroups.length ? returnGroups.map(({ key, items }) => `<article class="approval-person-group return-person-group" data-return-group="${escapeHtml(key)}"><header class="approval-person-heading"><div><strong>${escapeHtml(items[0].requesterName || "-")}님의 대여 장비</strong><span>${escapeHtml(items[0].studentNumber || "-")} · ${escapeHtml(items[0].requesterEmail || "-")}</span><small>미반납 장비 ${items.length}개 · 학생 반납 신청 여부와 관계없이 표시</small></div><div class="return-group-actions"><label><input type="checkbox" data-return-select-group="${escapeHtml(key)}" checked /><span>신청 전체 선택</span></label><button class="secondary-button" type="button" data-return-components-group="${escapeHtml(key)}">구성품 전체 확인</button><button class="primary-button" type="button" data-return-approve-group="${escapeHtml(key)}">이 신청 반납 승인</button></div></header><div class="approval-group-items">${items.map((application) => `<article class="approval-card return-approval-card approval-equipment-row" data-return-card="${escapeHtml(application.id)}"><label class="approval-equipment-select"><input type="checkbox" data-return-item="${escapeHtml(key)}" value="${escapeHtml(application.id)}" checked /><span><strong>${escapeHtml(application.name || "-")}</strong><small>${escapeHtml(application.assetNo || "")} · ${application.returnRequested ? "학생 반납 신청 접수" : "학생 신청 없이 반납 가능"}</small></span></label><div class="return-admin-components">${(application.returnComponents || []).length ? application.returnComponents.map((component) => `<label><input type="checkbox" data-return-component /> ${escapeHtml(component)}</label>`).join("") : "<span>구성품 없음</span>"}</div><textarea class="return-review-reason" placeholder="처리 메모 (선택)"></textarea><div class="approval-actions"><button class="primary-button" type="button" data-admin-return-scan="${escapeHtml(application.id)}">QR로 반납 확인</button>${application.returnRequestRemoteId ? `<button class="secondary-button" type="button" data-return-hold="${escapeHtml(application.id)}">보류</button><button class="secondary-button" type="button" data-return-reject="${escapeHtml(application.id)}">거절</button>` : ""}</div></article>`).join("")}</div></article>`).join("") : `<p class="approval-empty">현재 대여 중인 반납 대상 장비가 없습니다.</p>`;
  const returnPanel = `<section class="operator-panel return-processing-panel"><div class="operator-panel-heading"><div><p class="section-kicker">RETURN PROCESSING</p><h3>반납 처리</h3><p>대여 중인 장비는 학생이 온라인 반납 신청을 하지 않아도 목록에 표시됩니다. 실물과 구성품 확인 후 처리하세요.</p></div><span class="qr-return-hint">장비별 QR 스캔으로 반납을 확인합니다.</span></div><div class="return-bulk-actions"><label><input type="checkbox" data-return-select-all checked /><span>전체 장비 선택</span></label><button class="secondary-button" type="button" data-return-components-all>구성품 전체 확인</button><button class="secondary-button operator-return-approve-selected" type="button">선택 반납 승인</button><button class="primary-button operator-return-approve-all" type="button" ${pendingReturnApplications.length ? "" : "disabled"}>전체 반납 승인</button></div><div class="approval-list">${returnApprovalCards}</div></section>`;
  const wishRows = state.operatorWishes?.length ? state.operatorWishes.map((wish) => `<article class="operator-wish-row"><div><strong>${escapeHtml(wish.equipment_name || "희망 장비")}</strong><span>${escapeHtml(wish.category || "기타")}</span></div><time datetime="${escapeHtml(wish.created_at || "")}">${wish.created_at ? new Date(wish.created_at).toLocaleString("ko-KR", { dateStyle: "medium", timeStyle: "short" }) : "신청일 미상"}</time></article>`).join("") : state.operatorWishesError ? `<p class="approval-empty">${escapeHtml(state.operatorWishesError)}</p>` : state.operatorWishes === null ? `<p class="approval-empty">희망 장비 신청을 불러오는 중입니다.</p>` : `<p class="approval-empty">접수된 희망 장비 신청이 없습니다.</p>`;
  const wishPanel = `<section class="operator-panel"><div class="operator-panel-heading"><div><p class="section-kicker">EQUIPMENT WISHES</p><h3>희망 장비 신청</h3><p>학생들이 요청한 장비와 종류, 신청일을 확인할 수 있습니다.</p></div></div><div class="operator-wish-list">${wishRows}</div></section>`;
  const activities = readStorage("borrowbom-admin-activity-v1", []);
  const recordActivity = (action, subject, reason = "", equipmentId = null, requestId = null) => { const entry = { at: new Date().toISOString(), actor: profile.email, action, subject, reason }; const next = [entry, ...readStorage("borrowbom-admin-activity-v1", [])].slice(0, 500); writeStorage("borrowbom-admin-activity-v1", next); const adapter = window.BorrowbomSupabase; if (adapter?.isReady()) void adapter.createAdminActivity({ actorEmail: profile.email, action, subject, reason, equipmentId, requestId }); };
  const metric = (key, label, count, note = "") => `<button type="button" class="admin-metric" data-admin-jump="${key}"><span>${label}</span><strong>${count}</strong><small>${note}</small></button>`;
  elements.operatorBody.innerHTML = `<div class="admin-dashboard-layout"><aside class="admin-sidebar"><div class="admin-sidebar-brand"><img src="assets/ewha-logo.png" alt=""/><span><strong>이화 조형예대</strong><small>장비대여 운영</small></span></div><nav class="admin-dashboard-nav" id="adminDashboardNav" aria-label="관리자 메뉴"><button data-admin-tab="overview" class="active">대시보드</button><button data-admin-tab="pickup">수령 예정</button><button data-admin-tab="due">오늘 반납 예정</button><button data-admin-tab="overdue">연체</button><button data-admin-tab="approvals">대여·연장 승인</button><button data-admin-tab="returns">반납 승인</button><button data-admin-tab="rented">현재 대여 중</button><button data-admin-tab="repair">수리 및 점검</button><button data-admin-tab="inventory">장비 관리 · QR</button><button data-admin-tab="borrowers">대여자 목록</button><button data-admin-tab="activity">활동 기록</button></nav></aside><main class="admin-dashboard-content"><header class="admin-global-bar"><button class="admin-menu-toggle" type="button" aria-expanded="false" aria-controls="adminDashboardNav">☰ 메뉴</button><span class="admin-global-identity"><strong>${escapeHtml(profile.name || "운영자")}</strong><small>${escapeHtml(profile.email || "")}</small></span><button type="button" class="primary-button admin-qr-process-button" data-admin-open-qr>QR 수령·반납 처리</button><div class="admin-account-actions"><a href="index.html">사이트로 돌아가기</a><button type="button" data-admin-logout>로그아웃</button></div></header>
    <section class="admin-view active" data-admin-view="overview"><header class="admin-welcome"><div><p class="section-kicker">EWHA EQUIPMENT ADMIN</p><h2>운영 대시보드</h2></div></header><aside class="admin-auth-notice" id="adminAuthNotice" hidden>Supabase Auth의 관리자 권한이 연결되지 않아 현재 브라우저에 저장된 신청만 표시됩니다. 전체 학생 대여 기록과 관리자 작업 저장은 관리자 Auth 세션이 필요합니다.</aside><div class="admin-metrics">${metric("pickup", "오늘 수령 예정", todayPickup.length, today)}${metric("due", "오늘 반납 예정", todayReturn.length, today)}${metric("overdue", "연체", overdueItems.length, "반납일 초과")}${metric("approvals", "대여·연장 승인", pendingApplications.length + pendingExtensions.length, `대여 ${pendingApplications.length} · 연장 ${pendingExtensions.length}`)}${metric("returns", "반납 승인", pendingReturnApprovalCount, "반납 확인 대기")}${metric("rented", "현재 대여 중", currentlyRented.length)}${metric("repair", "수리 및 점검 중", equipment.filter((item) => ["파손·수리", "수리", "점검"].includes(item.status)).length)}</div><div class="admin-overview-columns"><section class="operator-panel"><h3>최근 신청</h3><p>신청 승인 메뉴에서 전체 목록을 확인할 수 있습니다.</p><button class="secondary-button" data-admin-tab="approvals">승인 대기 목록 보기</button></section><section class="operator-panel"><h3>운영 현황</h3><p>등록 장비 ${equipment.length}대 · 신청 기록 ${applications.length}건</p><button class="secondary-button" data-admin-tab="borrowers">대여 기록 검색</button></section></div></section>
    <section class="admin-view" data-admin-view="pickup"><div class="operator-panel"><div class="operator-panel-heading"><div><h3>수령 예정</h3><p>실제 전달할 개별 장비의 QR코드를 스캔하거나 목록에서 선택해 수령을 완료합니다.</p></div></div><div class="pickup-bulk-actions"><label><input type="checkbox" data-pickup-select-all checked /><span>전체 선택</span></label><button class="primary-button" type="button" data-pickup-checkout-selected disabled>선택 수령 완료 처리 <span data-pickup-selected-count>0</span></button></div><div class="approval-list">${pickupGroups.length ? pickupGroups.map(({ key, items }) => `<article class="approval-person-group pickup-person-group"><header class="approval-person-heading"><div><strong>${escapeHtml(items[0].requesterName || "-")}님의 수령</strong><span>${escapeHtml(items[0].studentNumber || "-")} · ${escapeHtml(items[0].requesterEmail || "-")}</span><small>장비 ${items.length}개 · 수량 ${items.length}</small></div></header><div class="approval-group-items">${items.map((item) => `<article class="approval-card approval-equipment-row"><label class="approval-equipment-select"><input type="checkbox" data-pickup-item value="${escapeHtml(item.id)}" checked /><span><strong>${escapeHtml(item.name || "-")}</strong><small>${escapeHtml(item.assetNo || "식별번호 미등록")} · ${escapeHtml(item.startDate || "")}</small></span></label><button class="primary-button" type="button" data-admin-checkout-scan="${escapeHtml(item.id)}">QR로 수령 처리</button></article>`).join("")}</div></article>`).join("") : "<p>오늘 수령 예정이 없습니다.</p>"}</div></div></section>
    <section class="admin-view" data-admin-view="due"><div class="operator-panel"><h3>오늘 반납 예정</h3>${todayReturn.map((item) => `<p>${escapeHtml(item.requesterName || "-")} · ${escapeHtml(item.name || "")} · ${escapeHtml(item.assetNo || "")}</p>`).join("") || "<p>오늘 반납 예정이 없습니다.</p>"}</div></section>
    <section class="admin-view" data-admin-view="overdue"><div class="operator-panel"><h3>연체 장비</h3>${overdueItems.map((item) => `<p class="overdue">${escapeHtml(item.requesterName || "-")} · ${escapeHtml(item.name || "")} · 반납 예정 ${escapeHtml(item.endDate || "-")}</p>`).join("") || "<p>연체 장비가 없습니다.</p>"}</div></section>
    <section class="admin-view" data-admin-view="rented"><div class="operator-panel"><h3>현재 대여 중</h3>${currentlyRented.map((item) => `<p>${escapeHtml(item.requesterName || "-")} · ${escapeHtml(item.name || "")} · ${escapeHtml(item.startDate)} ~ ${escapeHtml(item.endDate)}</p>`).join("") || "<p>대여 중인 장비가 없습니다.</p>"}</div></section>
    <section class="admin-view" data-admin-view="repair"><div class="operator-panel"><h3>수리 및 점검 중</h3>${equipment.filter((item) => ["파손·수리", "수리", "점검"].includes(item.status)).map((item) => `<p>${escapeHtml(item.name)} · ${escapeHtml(item.assetNo)} · ${escapeHtml(item.status)}</p>`).join("") || "<p>수리 또는 점검 중인 장비가 없습니다.</p>"}</div></section>
    <section class="admin-view" data-admin-view="approvals"><section class="operator-panel"><div class="operator-panel-heading"><div><p class="section-kicker">APPROVALS</p><h3>대여 신청 승인</h3><p>승인 후 수령 대기와 실제 수령을 구분해 관리합니다.</p></div><button class="primary-button operator-approve-all" type="button" ${pendingApplications.length ? "" : "disabled"}>전체 승인</button></div><div class="approval-list">${approvalCards}</div></section><section class="operator-panel"><div class="operator-panel-heading"><h3>연장 신청 승인</h3><button class="primary-button operator-extension-approve-all" type="button" ${pendingExtensions.length ? "" : "disabled"}>전체 승인</button></div><div class="approval-list">${extensionCards}</div></section></section>
    <section class="admin-view" data-admin-view="returns">${returnPanel}</section>
    <section class="admin-view" data-admin-view="inventory"><section class="operator-panel"><div class="operator-panel-heading"><div><p class="section-kicker">EQUIPMENT STATUS</p><h3>장비 원장 및 상태 관리</h3><p>상태 사유와 수정 정보는 활동 기록에 남습니다.</p></div></div><div class="inventory-toolbar"><label class="inventory-category-filter" for="operatorInventoryCategory">장비 카테고리<select id="operatorInventoryCategory">${inventoryCategories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("")}</select></label><label class="inventory-search" for="operatorInventorySearch"><span class="sr-only">장비 상태 검색</span><input id="operatorInventorySearch" type="search" placeholder="장비명 또는 식별번호 검색" /></label></div><div class="inventory-status-list">${inventoryRows}</div></section>${wishPanel}
    <section class="operator-panel"><div class="operator-panel-heading"><div><p class="section-kicker">ADD EQUIPMENT</p><h3>새 장비 등록</h3><p>식별코드가 <strong>카테고리약어-등록연도-장비번호</strong> 형식으로 자동 부여됩니다. 예: CAM-2026-001</p></div></div>
      <form id="operatorEquipmentForm" class="operator-form" novalidate>
        <div class="field"><label for="operatorCategory">장비 종류</label><select id="operatorCategory" name="category" required>${categoryOptions}</select></div>
        <div class="field"><label for="operatorName">장비명</label><input id="operatorName" name="name" placeholder="예: Canon EOS R10" required /></div>
        <div class="field"><label for="operatorSpec">사양</label><input id="operatorSpec" name="spec" placeholder="예: 미러리스 카메라" /></div>
        <div class="field"><label for="operatorRegistrationYear">등록 연도</label><input id="operatorRegistrationYear" name="registrationYear" type="number" min="2000" max="2100" value="${new Date().getFullYear()}" required /></div>
        <div class="field"><label for="operatorLocation">보관 위치</label><input id="operatorLocation" name="location" value="309호" required /></div>
        <div class="field"><label for="operatorStock">수량</label><input id="operatorStock" name="stock" type="number" min="1" value="1" required /></div>
        <div class="field"><label for="operatorImage">실제 사진</label><input id="operatorImage" name="imageUrl" type="url" placeholder="사진 URL (선택)" /><input id="operatorImageFile" name="imageFile" type="file" accept="image/*" aria-label="장비 사진 직접 업로드" /></div>
        <div class="field operator-wide"><label for="operatorComponents">구성품</label><input id="operatorComponents" name="components" placeholder="쉼표로 구분: 본체, 배터리, 충전기" /></div>
        <button class="primary-button" type="submit">장비 등록하기</button>
        <p class="form-error" id="operatorError" role="alert"></p>
      </form>
    </section>
    <section class="operator-panel"><div class="operator-panel-heading"><div><p class="section-kicker">EQUIPMENT QR</p><h3>장비 QR 만들기</h3><p>장비별 QR을 다운로드하거나 전체 QR을 한 번에 인쇄할 수 있습니다.</p></div></div><button class="secondary-button operator-print-all-qr" id="operatorPrintAllQr" type="button">전체 QR 인쇄</button><div class="operator-qr-grid">${equipment.map((item) => `<button class="operator-qr-item" type="button" data-qr-equipment="${escapeHtml(item.id)}"><span>${escapeHtml(item.name)}</span><small>${escapeHtml(item.assetNo || "")}</small></button>`).join("")}</div></section>
    </section><section class="admin-view" data-admin-view="borrowers"><section class="operator-panel"><div class="operator-panel-heading"><div><p class="section-kicker">BORROWERS</p><h3>대여자 및 학기별 대여 기록</h3><p>학번·이름·장비·대여 기간·반납 상태로 검색합니다.</p></div><div class="semester-export"><select id="semesterYear" aria-label="학년도">${[new Date().getFullYear(), new Date().getFullYear()-1, new Date().getFullYear()-2].map((year) => `<option>${year}</option>`).join("")}</select><select id="semesterTerm" aria-label="학기"><option value="1">1학기</option><option value="2">2학기</option></select><button type="button" id="exportSemester">엑셀용 CSV 내려받기</button></div></div><input type="search" id="borrowerSearch" class="admin-search" placeholder="학번, 이름, 장비번호, 대여 기간, 반납 상태 검색" /><div class="operator-table-wrap"><table class="operator-table"><thead><tr><th>이름</th><th>이메일</th><th>학번</th><th>장비</th><th>기간</th><th>신청 시간</th><th>상태</th></tr></thead><tbody>${borrowerRows}</tbody></table></div></section></section>
    <section class="admin-view" data-admin-view="activity"><section class="operator-panel"><h3>관리자 활동 기록</h3><p>현재 브라우저에 기록된 관리 작업입니다.</p><div class="admin-activity-list">${activities.length ? activities.map((entry) => `<article><time>${escapeHtml(new Date(entry.at).toLocaleString("ko-KR"))}</time><strong>${escapeHtml(entry.actor)}</strong><span>${escapeHtml(entry.action)} · ${escapeHtml(entry.subject)}</span>${entry.reason ? `<small>${escapeHtml(entry.reason)}</small>` : ""}</article>`).join("") : "<p>기록된 활동이 없습니다.</p>"}</div></section></section></main></div>`;
  removeEnglishSectionKickers(elements.operatorBody);
  bindAdminPickupBulkActions(profile);
  const activateAdminView = (view) => { elements.operatorBody.querySelectorAll("[data-admin-view]").forEach((node) => node.classList.toggle("active", node.dataset.adminView === view)); elements.operatorBody.querySelectorAll("[data-admin-tab]").forEach((node) => node.classList.toggle("active", node.dataset.adminTab === view)); };
  if (window.BorrowbomSupabase?.isReady()) void window.BorrowbomSupabase.client.auth.getSession().then(({ data }) => { const user = data?.session?.user; const notice = elements.operatorBody.querySelector("#adminAuthNotice"); if (notice) notice.hidden = Boolean(user?.app_metadata?.role === "admin"); });
  if (window.BorrowbomSupabase?.isReady()) void window.BorrowbomSupabase.listAdminActivity().then((result) => {
    const list = elements.operatorBody.querySelector(".admin-activity-list");
    if (!list || result?.error || !Array.isArray(result.data)) return;
    list.innerHTML = result.data.length ? result.data.map((entry) => `<article><time>${escapeHtml(new Date(entry.created_at).toLocaleString("ko-KR"))}</time><strong>${escapeHtml(entry.actor_email)}</strong><span>${escapeHtml(entry.action)} · ${escapeHtml(entry.subject)}</span>${entry.reason ? `<small>${escapeHtml(entry.reason)}</small>` : ""}</article>`).join("") : "<p>기록된 활동이 없습니다.</p>";
  });
  elements.operatorBody.querySelectorAll("[data-admin-tab]").forEach((button) => button.addEventListener("click", () => { activateAdminView(button.dataset.adminTab); document.body.classList.remove("admin-menu-open"); elements.operatorBody.querySelector(".admin-menu-toggle")?.setAttribute("aria-expanded", "false"); }));
  elements.operatorBody.querySelector(".admin-menu-toggle")?.addEventListener("click", (event) => { const expanded = event.currentTarget.getAttribute("aria-expanded") === "true"; event.currentTarget.setAttribute("aria-expanded", String(!expanded)); document.body.classList.toggle("admin-menu-open", !expanded); });
  elements.operatorBody.querySelector("[data-admin-logout]")?.addEventListener("click", async () => { state.adminVerified = false; state.adminProfile = null; await window.BorrowbomSupabase?.client?.auth.signOut(); localStorage.removeItem(studentProfileKey); window.top.location.assign(new URL("index.html", window.location.href).href); });
  elements.operatorBody.querySelectorAll("[data-admin-jump]").forEach((button) => button.addEventListener("click", () => activateAdminView(button.dataset.adminJump)));
  elements.operatorBody.querySelector("#borrowerSearch")?.addEventListener("input", (event) => { const query = event.target.value.toLocaleLowerCase("ko-KR"); elements.operatorBody.querySelectorAll(".operator-table tbody tr").forEach((row) => row.hidden = !row.textContent.toLocaleLowerCase("ko-KR").includes(query)); });
  elements.operatorBody.querySelector("#exportSemester")?.addEventListener("click", () => { const year = Number(elements.operatorBody.querySelector("#semesterYear").value); const term = elements.operatorBody.querySelector("#semesterTerm").value; const from = `${year}-${term === "1" ? "03-01" : "09-01"}`; const until = term === "1" ? `${year}-08-31` : `${year+1}-02-28`; const rows = applications.filter((item) => item.startDate >= from && item.startDate <= until); const quote = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`; const csv = [ ["학번", "이름", "장비", "장비번호", "대여 시작", "반납 예정", "반납 상태"], ...rows.map((item) => [item.studentNumber, item.requesterName, item.name, item.assetNo, item.startDate, item.endDate, isOverdue(item) ? "연체" : statusLabels[item.status] || item.status]) ].map((row) => row.map(quote).join(",")).join("\r\n"); const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }); const link = document.createElement("a"); link.href = URL.createObjectURL(blob); link.download = `장비대여_${year}_${term}학기.csv`; link.click(); URL.revokeObjectURL(link.href); });
  elements.operatorBody.querySelectorAll("[data-admin-checkout-scan]").forEach((button) => button.addEventListener("click", () => { const row = state.applications.find((item) => item.id === button.dataset.adminCheckoutScan); if (!row?.remoteRequestId) { showToast("연결된 승인 신청을 찾을 수 없습니다."); return; } qrAdminOperation = { kind: "checkout", requestId: row.remoteRequestId, equipmentId: row.equipmentId, assetNo: row.assetNo }; void openQrDialog(); }));
  elements.operatorBody.querySelectorAll("[data-admin-return-scan]").forEach((button) => button.addEventListener("click", () => { const row = state.applications.find((item) => item.id === button.dataset.adminReturnScan); if (!row?.remoteRequestId) { showToast("연결된 대여 신청을 찾을 수 없습니다."); return; } qrAdminOperation = { kind: "return", requestId: row.remoteRequestId, equipmentId: row.equipmentId, assetNo: row.assetNo }; void openQrDialog(); }));
  elements.operatorBody.querySelector("[data-admin-open-qr]")?.addEventListener("click", () => { qrAdminOperation = null; void openQrDialog(); });
  elements.operatorBody.querySelector("#operatorEquipmentForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    const category = form.elements.category.value;
    const error = form.querySelector("#operatorError");
    if (!name) { error.textContent = "장비명을 입력해주세요."; return; }
    const registrationYear = Math.min(2100, Math.max(2000, Number(form.elements.registrationYear.value) || new Date().getFullYear()));
    const code = nextEquipmentCode(category, registrationYear);
    const stock = Math.max(1, Number(form.elements.stock.value) || 1);
    const photoFile = form.elements.imageFile.files?.[0];
    if (photoFile && photoFile.size > 5 * 1024 * 1024) { error.textContent = "사진은 5MB 이하로 선택해주세요."; return; }
    let uploadedImage = form.elements.imageUrl.value.trim();
    if (photoFile) { try { uploadedImage = await compressEquipmentPhoto(photoFile); } catch (photoError) { error.textContent = photoError.message; return; } }
    const newItem = { id: code, assetNo: code, name: `${name}${form.elements.spec.value.trim() ? ` · ${form.elements.spec.value.trim()}` : ""}`, category, symbol: symbolForCategory(category), stock, total: stock, description: `${name} · 관리번호 ${code}`, location: form.elements.location.value.trim() || "309호", deposit: "없음", maxDays: 14, color: "#e8f1ec", components: form.elements.components.value.split(",").map((value) => value.trim()).filter(Boolean), caution: "사용 후 구성품을 확인하고 보관 장소에 반납해주세요.", imageUrl: uploadedImage || imageUrlForCategory(category) };
    let registeredItem = newItem;
    if (window.BorrowbomSupabase?.isReady()) {
      const saved = await window.BorrowbomSupabase.createEquipment({ category, modelName: name, spec: form.elements.spec.value.trim(), assetNo: code, status: "대여 가능", location: newItem.location, components: newItem.components, description: newItem.description, imageUrl: newItem.imageUrl });
      if (saved?.error || !saved?.data) { error.textContent = "Supabase에 장비를 등록하지 못했습니다. 관리자 Auth 역할과 RLS를 확인해주세요."; return; }
      registeredItem = normalizeRemoteEquipment(saved.data);
    }
    equipment = [...equipment, registeredItem];
    if (!window.BorrowbomSupabase?.isReady()) {
      const customEquipment = readStorage(storageKeys.operatorEquipment, []);
      writeStorage(storageKeys.operatorEquipment, [...customEquipment, registeredItem]);
    }
    categories = ["전체", ...new Set(equipment.map((item) => item.category))];
    renderFilters(); renderEquipment();
    renderOperatorDashboard(profile);
    recordActivity("장비 등록", `${registeredItem.name} (${code})`, "새 장비 등록", registeredItem.id);
    showToast(`${code} 장비가 등록되었습니다.`);
  });
  elements.operatorBody.querySelectorAll("[data-qr-equipment]").forEach((button) => button.addEventListener("click", () => openEquipmentQrPrint(button.dataset.qrEquipment)));
  elements.operatorBody.querySelector("#operatorPrintAllQr")?.addEventListener("click", openAllEquipmentQrPrint);
  elements.operatorBody.querySelectorAll("[data-equipment-status]").forEach((select) => select.addEventListener("change", async (event) => {
    const item = equipment.find((entry) => entry.id === event.currentTarget.dataset.equipmentStatus);
    if (!item) return;
    const status = event.currentTarget.value;
    const adapter = window.BorrowbomSupabase;
    const reason = elements.operatorBody.querySelector(`[data-status-reason="${CSS.escape(item.id)}"]`)?.value.trim() || "";
    if (adapter && adapter.isReady() && !isLocalAsset(item.id)) { const saved = await adapter.updateEquipmentStatus(item.id, status, reason); if (saved?.error) { showToast("장비 상태를 저장하지 못했습니다. 관리자 Auth 연결을 확인해주세요."); event.currentTarget.value = item.status || "대여 가능"; return; } }
    item.status = status;
    item.statusReason = reason;
    recordActivity("장비 상태 변경", `${item.name} (${item.assetNo}) → ${status}`, reason || "사유 미입력", isLocalAsset(item.id) ? null : item.id);
    item.stock = status === "대여 가능" ? (item.total || 1) : 0;
    writeStorage(storageKeys.operatorEquipment, equipment.filter((entry) => isLocalAsset(entry.id)));
    renderEquipment();
    renderOperatorDashboard(profile);
    showToast(`${item.name} 상태를 ${status}(으)로 변경했습니다.`);
  }));
  const filterInventory = () => {
    const category = elements.operatorBody.querySelector("#operatorInventoryCategory")?.value || "전체";
    const query = (elements.operatorBody.querySelector("#operatorInventorySearch")?.value || "").trim().toLocaleLowerCase("ko-KR");
    elements.operatorBody.querySelectorAll("[data-inventory-category]").forEach((row) => { const matchesCategory = category === "전체" || row.dataset.inventoryCategory === category; const matchesQuery = !query || row.textContent.toLocaleLowerCase("ko-KR").includes(query); row.hidden = !(matchesCategory && matchesQuery); });
  };
  elements.operatorBody.querySelector("#operatorInventoryCategory")?.addEventListener("change", filterInventory);
  elements.operatorBody.querySelector("#operatorInventorySearch")?.addEventListener("input", filterInventory);
  elements.operatorBody.querySelectorAll("[data-save-asset]").forEach((button) => button.addEventListener("click", async () => {
    const item = equipment.find((entry) => entry.id === button.dataset.saveAsset);
    const row = button.closest("[data-inventory-row]");
    if (!item || !row) return;
    const file = row.querySelector("[data-asset-photo]").files?.[0];
    if (file && file.size > 5 * 1024 * 1024) { showToast("사진은 5MB 이하로 선택해주세요."); return; }
    let image = item.imageUrl;
    if (file) { try { image = await compressEquipmentPhoto(file); } catch (_) { showToast("사진을 읽지 못했습니다."); return; } }
    const oldName = item.name;
    const modelName = row.querySelector("[data-asset-name]").value.trim() || item.modelName || item.name;
    const spec = row.querySelector("[data-asset-spec]").value.trim();
    const components = row.querySelector("[data-asset-components]").value.split(",").map((part) => part.trim()).filter(Boolean);
    const damageHistory = row.querySelector("[data-asset-damage]").value.trim();
    const statusReason = row.querySelector(`[data-status-reason="${CSS.escape(item.id)}"]`)?.value.trim() || "";
    if (!isLocalAsset(item.id) && window.BorrowbomSupabase?.isReady()) {
      const saved = await window.BorrowbomSupabase.updateEquipmentDetails(item.id, { modelName, spec, description: `${modelName}${spec ? ` · ${spec}` : ""}`, components, imageUrl: image || null, damageHistory, statusReason });
      if (saved?.error) { showToast("장비 정보를 저장하지 못했습니다. 관리자 Auth 역할을 확인해주세요."); return; }
    }
    item.modelName = modelName;
    item.spec = spec;
    item.name = `${item.category} · ${modelName}${spec ? ` ${spec}` : ""}`;
    item.description = `${modelName}${spec ? ` · ${spec}` : ""}`;
    item.components = components;
    item.damageHistory = damageHistory;
    item.statusReason = statusReason;
    if (image) item.imageUrl = image;
    if (isLocalAsset(item.id)) writeStorage(storageKeys.operatorEquipment, equipment.filter((entry) => isLocalAsset(entry.id)));
    recordActivity("장비 정보 수정", `${oldName} → ${item.name}`, item.damageHistory || "사양/구성품/사진 수정", isLocalAsset(item.id) ? null : item.id);
    renderEquipment(); renderOperatorDashboard(profile); showToast("장비 정보를 저장했습니다.");
  }));
  const updateApproval = async (applicationId, nextStatus, silent = false) => {
    const application = state.applications.find((entry) => entry.id === applicationId);
    if (!application) return false;
    const adapter = window.BorrowbomSupabase;
    const approve = nextStatus === "approved";
    if (adapter?.isReady() && application.remoteRequestId) {
      const result = await adapter.reviewRentalRequest(application.remoteRequestId, approve);
      if (result?.error) { showToast("승인 상태를 저장하지 못했어요. 관리자 권한과 연결을 확인해주세요.", { centered: true }); return false; }
    }
    const relatedRows = application.remoteRequestId
      ? state.applications.filter((entry) => entry.remoteRequestId === application.remoteRequestId && (entry.requestType || "대여") === "대여")
      : [application];
    relatedRows.forEach((entry) => {
      entry.status = approve ? "approved" : "rejected";
      entry.requestStatus = approve ? "수령 대기" : "거절";
      const asset = equipment.find((item) => item.id === entry.equipmentId);
      if (asset) { asset.status = approve ? "승인 후 수령 대기" : "대여 가능"; asset.stock = approve ? 0 : (asset.total || 1); }
    });
    recordActivity(approve ? "대여 승인 · 수령 대기" : "대여 거절", `${application.requesterName || ""} · ${application.name} (${application.assetNo})`, approve ? "실물 수령은 장비 QR 스캔 후 처리" : "", application.equipmentId, application.remoteRequestId);
    writeStorage(storageKeys.applications, state.applications);
    void refreshRentalAvailability();
    renderRentals();
    if (!silent) { renderOperatorDashboard(profile); showToast(approve ? "대여 신청을 승인했습니다. 실제 수령은 기자재실에서 QR 처리 후 시작됩니다." : "대여 신청을 거절했습니다."); }
    return true;
  };
  elements.operatorBody.querySelectorAll("[data-approve-id]").forEach((button) => button.addEventListener("click", () => updateApproval(button.dataset.approveId, "approved")));
  elements.operatorBody.querySelectorAll("[data-reject-id]").forEach((button) => button.addEventListener("click", () => updateApproval(button.dataset.rejectId, "rejected")));
  const approveRentalGroup = async (key, selectedOnly = false) => {
    const ids = selectedOnly
      ? [...elements.operatorBody.querySelectorAll(`[data-approval-item="${CSS.escape(key)}"]:checked`)].map((input) => input.value)
      : (approvalGroups.find((group) => group.key === key)?.items || []).map((entry) => entry.id);
    if (!ids.length) { showToast("승인할 장비를 선택해주세요."); return; }
    const idsToUpdate = [...new Map(ids.map((id) => { const row = state.applications.find((entry) => entry.id === id); return [row?.remoteRequestId ? `remote:${row.remoteRequestId}` : `local:${id}`, id]; })).values()];
    const results = await Promise.all(idsToUpdate.map((id) => updateApproval(id, "approved", true)));
    renderOperatorDashboard(profile);
    const failed = results.filter((result) => result === false).length;
    showToast(failed ? `${ids.length - failed}개 신청 처리 완료, ${failed}건은 저장에 실패했습니다.` : `${ids.length}개 장비의 대여 신청을 승인했습니다.`);
  };
  elements.operatorBody.querySelectorAll("[data-approve-group]").forEach((button) => button.addEventListener("click", () => approveRentalGroup(button.dataset.approveGroup)));
  elements.operatorBody.querySelectorAll("[data-approve-selected]").forEach((button) => button.addEventListener("click", () => approveRentalGroup(button.dataset.approveSelected, true)));
  const updateExtension = (requestId, status, silent = false) => {
    const requests = readStorage(storageKeys.extensions, []);
    const request = requests.find((entry) => entry.id === requestId);
    if (!request) return;
    request.status = status;
    if (status === "approved") {
      const rental = state.applications.find((entry) => entry.id === request.rentalId);
      if (rental) rental.endDate = request.requestedEndDate;
      writeStorage(storageKeys.applications, state.applications);
    }
    writeStorage(storageKeys.extensions, requests);
    renderRentals();
    if (!silent) { renderOperatorDashboard(profile); showToast(status === "approved" ? "연장 신청을 승인했습니다." : "연장 신청을 거절했습니다."); }
  };
  elements.operatorBody.querySelectorAll("[data-extension-approve]").forEach((button) => button.addEventListener("click", () => updateExtension(button.dataset.extensionApprove, "approved")));
  elements.operatorBody.querySelectorAll("[data-extension-reject]").forEach((button) => button.addEventListener("click", () => updateExtension(button.dataset.extensionReject, "rejected")));
  const approveExtensionIds = (ids) => {
    if (!ids.length) { showToast("승인할 연장 신청이 없습니다."); return; }
    ids.forEach((id) => updateExtension(id, "approved", true));
    renderOperatorDashboard(profile);
    showToast(`연장 신청 ${ids.length}건을 승인했습니다.`);
  };
  elements.operatorBody.querySelectorAll("[data-extension-approve-group]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.extensionApproveGroup;
    const ids = [...elements.operatorBody.querySelectorAll(`[data-extension-item="${CSS.escape(key)}"]:checked`)].map((input) => input.value);
    approveExtensionIds(ids);
  }));
  elements.operatorBody.querySelector(".operator-extension-approve-all")?.addEventListener("click", () => approveExtensionIds(pendingExtensions.map((request) => request.id)));
  elements.operatorBody.querySelector(".operator-approve-all")?.addEventListener("click", async () => {
    const allPendingIds = [...new Map(pendingApplications.map((application) => [application.remoteRequestId ? `remote:${application.remoteRequestId}` : `local:${application.id}`, application.id])).values()];
    const results = await Promise.all(allPendingIds.map((id) => updateApproval(id, "approved", true)));
    const failed = results.filter((result) => result === false).length;
    showToast(failed ? `${allPendingIds.length - failed}건 승인, ${failed}건 저장 실패` : `${allPendingIds.length}건을 모두 승인했습니다.`);
    renderOperatorDashboard(profile);
  });
  const updateReturnRequest = async (requestId, nextStatus, silent = false) => {
    const card = elements.operatorBody.querySelector(`[data-return-card="${CSS.escape(requestId)}"]`);
    const request = state.applications.find((entry) => entry.id === requestId);
    if (!request || !card) return false;
    const reason = card.querySelector(".return-review-reason")?.value.trim() || "";
    if (nextStatus === "returned" && [...card.querySelectorAll("[data-return-component]")].some((checkbox) => !checkbox.checked)) { showToast("반납 구성품을 모두 확인해주세요."); return false; }
    if (nextStatus === "rejected" && !reason) { showToast("거절 사유를 입력해주세요."); return false; }
    if (request.remoteRequestId && window.BorrowbomSupabase?.isReady()) {
      const returnRequest = state.applications.find((entry) =>
        (entry.requestType || "대여") === "반납" &&
        entry.sourceRequestId === request.remoteRequestId &&
        entry.equipmentId === request.equipmentId &&
        !["returned", "반납 완료"].includes(entry.status)
      );
      const returnRequestId = request.returnRequestRemoteId || returnRequest?.remoteRequestId;
      if (nextStatus === "returned") {
        const result = await window.BorrowbomSupabase.completeRentalItemReturns(request.sourceRequestId || request.remoteRequestId, [request.equipmentId]);
        const outcome = result?.data?.results?.[0];
        if (result?.error || outcome?.ok === false) { showToast(`반납 상태를 저장하지 못했어요: ${outcome?.reason || result?.error?.message || "권한과 연결을 확인해주세요."}`); return false; }
      } else if (nextStatus === "return_hold") {
        if (!returnRequestId) { showToast("연결된 반납 신청을 찾을 수 없습니다. 목록을 새로고침해주세요."); return false; }
        const result = await window.BorrowbomSupabase.setRentalReturnHold(returnRequestId, request.equipmentId, reason);
        if (result?.error) { showToast("보류 메모를 저장하지 못했어요. 관리자 권한과 연결을 확인해주세요."); return false; }
      } else {
        if (!returnRequestId) { showToast("연결된 반납 신청을 찾을 수 없습니다. 목록을 새로고침해주세요."); return false; }
        const result = await window.BorrowbomSupabase.updateRentalRequestStatus(returnRequestId, nextStatus === "rejected" ? "거절" : "반납 확인 대기");
        if (result?.error) { showToast("반납 상태를 저장하지 못했어요. 권한과 연결을 확인해주세요."); return false; }
      }
    }
    request.status = nextStatus === "returned" ? "returned" : nextStatus === "rejected" ? "rejected" : "return_hold";
    request.reviewReason = reason;
    recordActivity(nextStatus === "returned" ? "반납 처리" : nextStatus === "rejected" ? "반납 거절" : "반납 보류", `${request.requesterName || ""} · ${request.name} (${request.assetNo})`, reason, request.equipmentId, request.remoteRequestId);
    const original = state.applications.find((entry) => (entry.requestType || "대여") === "대여" && entry.equipmentId === request.equipmentId && (request.sourceRequestId ? entry.remoteRequestId === request.sourceRequestId : entry.requesterEmail === request.requesterEmail) && !["returned", "rejected"].includes(entry.status));
    if (original) { original.returnReviewStatus = request.status; original.returnReviewReason = reason; if (request.status === "returned") { original.status = "returned"; original.returnedAt = new Date().toISOString(); } }
    if (request.status === "returned") { const item = equipment.find((entry) => entry.id === request.equipmentId); if (item) { item.status = "대여 가능"; item.stock = item.total || 1; } }
    writeStorage(storageKeys.applications, state.applications); renderRentals();
    if (!silent) { renderOperatorDashboard(profile); showToast(nextStatus === "returned" ? "장비 반납 처리를 완료했습니다." : nextStatus === "rejected" ? "반납 신청을 거절했습니다." : "반납 신청을 보류했습니다."); }
    return true;
  };
  elements.operatorBody.querySelectorAll("[data-return-approve]").forEach((button) => button.addEventListener("click", () => updateReturnRequest(button.dataset.returnApprove, "returned")));
  elements.operatorBody.querySelectorAll("[data-return-hold]").forEach((button) => button.addEventListener("click", () => updateReturnRequest(button.dataset.returnHold, "return_hold")));
  elements.operatorBody.querySelectorAll("[data-return-reject]").forEach((button) => button.addEventListener("click", () => updateReturnRequest(button.dataset.returnReject, "rejected")));
  const approveReturnIds = async (ids) => {
    if (!ids.length) { showToast("승인할 반납 장비를 선택해주세요."); return; }
    const cards = ids.map((id) => elements.operatorBody.querySelector(`[data-return-card="${CSS.escape(id)}"]`));
    if (cards.some((card) => !card || [...card.querySelectorAll("[data-return-component]")].some((checkbox) => !checkbox.checked))) {
      showToast("전체 승인 전에 선택한 각 장비의 구성품을 모두 확인해주세요.", { centered: true });
      return;
    }
    const results = await Promise.all(ids.map((id) => updateReturnRequest(id, "returned", true)));
    const successCount = results.filter(Boolean).length;
    const failedCount = ids.length - successCount;
    if (successCount && window.BorrowbomSupabase?.isReady()) {
      await refreshOperatorApplications(profile);
      await initializeSupabaseEquipment();
      await refreshRentalAvailability();
      renderRentals();
    }
    renderOperatorDashboard(profile);
    showToast(failedCount ? `${successCount}개 처리 완료, ${failedCount}개는 상태·권한·구성품을 확인해주세요.` : `${successCount}개 장비의 반납을 승인했습니다.`);
  };
  elements.operatorBody.querySelectorAll("[data-return-approve-group]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.returnApproveGroup;
    const ids = [...elements.operatorBody.querySelectorAll(`[data-return-item="${CSS.escape(key)}"]:checked`)].map((input) => input.value);
    approveReturnIds(ids);
  }));
  elements.operatorBody.querySelectorAll("[data-return-approve-selected]").forEach((button) => button.addEventListener("click", () => {
    const key = button.dataset.returnApproveSelected;
    const ids = [...elements.operatorBody.querySelectorAll(`[data-return-item="${CSS.escape(key)}"]:checked`)].map((input) => input.value);
    approveReturnIds(ids);
  }));
  elements.operatorBody.querySelector(".operator-return-approve-selected")?.addEventListener("click", () => {
    const ids = [...elements.operatorBody.querySelectorAll("[data-return-item]:checked")].map((input) => input.value);
    approveReturnIds(ids);
  });
  elements.operatorBody.querySelector(".operator-return-approve-all")?.addEventListener("click", () => {
    if (!pendingReturnApplications.length) { showToast("반납 처리할 장비가 없습니다."); return; }
    if (!window.confirm(`현재 반납 목록 ${pendingReturnApplications.length}개를 모두 반납 완료 처리할까요? 실물과 구성품을 확인한 장비만 진행하세요.`)) return;
    approveReturnIds(pendingReturnApplications.map((application) => application.id));
  });
  elements.operatorBody.querySelector("[data-return-select-all]")?.addEventListener("change", (event) => {
    elements.operatorBody.querySelectorAll("[data-return-item]").forEach((input) => { input.checked = event.currentTarget.checked; });
    elements.operatorBody.querySelectorAll("[data-return-select-group]").forEach((input) => { input.checked = event.currentTarget.checked; });
  });
  elements.operatorBody.querySelectorAll("[data-return-select-group]").forEach((groupToggle) => groupToggle.addEventListener("change", () => {
    const key = groupToggle.dataset.returnSelectGroup;
    elements.operatorBody.querySelectorAll(`[data-return-item="${CSS.escape(key)}"]`).forEach((input) => { input.checked = groupToggle.checked; });
    const items = [...elements.operatorBody.querySelectorAll("[data-return-item]")];
    const selectAll = elements.operatorBody.querySelector("[data-return-select-all]");
    if (selectAll) selectAll.checked = items.length > 0 && items.every((input) => input.checked);
  }));
  const markReturnComponentsChecked = (cards) => cards.forEach((card) => card.querySelectorAll("[data-return-component]").forEach((input) => { input.checked = true; }));
  elements.operatorBody.querySelector("[data-return-components-all]")?.addEventListener("click", () => {
    markReturnComponentsChecked([...elements.operatorBody.querySelectorAll("[data-return-card]")]);
    showToast("모든 장비의 구성품을 확인 처리했습니다. 실물 확인 후 승인해주세요.");
  });
  elements.operatorBody.querySelectorAll("[data-return-components-group]").forEach((button) => button.addEventListener("click", () => {
    const group = elements.operatorBody.querySelector(`[data-return-group="${CSS.escape(button.dataset.returnComponentsGroup)}"]`);
    if (group) markReturnComponentsChecked([...group.querySelectorAll("[data-return-card]")]);
    showToast("해당 신청의 구성품을 확인 처리했습니다. 실물 확인 후 승인해주세요.");
  }));
}

function loadQrGeneratorLibrary() {
  if (window.QRCode) return Promise.resolve(window.QRCode);
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js";
    script.onload = () => resolve(window.QRCode);
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

async function openEquipmentQrPrint(equipmentId) {
  const item = findEquipmentByCode(equipmentId);
  if (!item) return;
  closeDialog(elements.operatorDialog);
  elements.qrResult.innerHTML = `<div class="qr-print-card"><div id="qrCanvas"></div><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.assetNo || "")}</span><div class="qr-print-actions"><button class="primary-button" id="qrPrintButton" type="button">인쇄하기</button><button class="secondary-button" id="qrDownloadButton" type="button">PNG 다운로드</button><button class="secondary-button" id="qrScanFromPrint" type="button">스캔 화면으로</button></div></div>`;
  openDialog(elements.qrDialog);
  try {
    const QRCode = await loadQrGeneratorLibrary();
    new QRCode(document.querySelector("#qrCanvas"), { text: `${window.location.origin}${window.location.pathname}#qr=${item.id}`, width: 220, height: 220, colorDark: "#00462A", colorLight: "#ffffff" });
  } catch (_) {
    elements.qrResult.insertAdjacentHTML("beforeend", `<p class="form-error">QR 생성 라이브러리를 불러오지 못했습니다. 식별코드 ${escapeHtml(item.assetNo || "")}를 사용해주세요.</p>`);
  }
  document.querySelector("#qrPrintButton")?.addEventListener("click", () => window.print());
  document.querySelector("#qrDownloadButton")?.addEventListener("click", () => downloadQrCode(item));
  document.querySelector("#qrScanFromPrint")?.addEventListener("click", () => { qrAutoAdd = false; elements.qrDialog.dataset.returnPicker = "false"; openQrDialog(); });
}

function downloadQrCode(item) {
  const source = document.querySelector("#qrCanvas canvas, #qrCanvas img");
  if (!source) return;
  const canvas = document.createElement("canvas");
  canvas.width = 440; canvas.height = 480;
  const context = canvas.getContext("2d");
  context.fillStyle = "#ffffff"; context.fillRect(0, 0, canvas.width, canvas.height);
  if (source.tagName === "CANVAS") context.drawImage(source, 110, 20, 220, 220); else { const image = new Image(); image.onload = () => { context.drawImage(image, 110, 20, 220, 220); context.fillStyle = "#00462A"; context.font = "bold 18px sans-serif"; context.textAlign = "center"; context.fillText(item.name, 220, 285); context.fillText(item.assetNo || "", 220, 320); const link = document.createElement("a"); link.download = `${item.assetNo || "equipment"}-QR.png`; link.href = canvas.toDataURL("image/png"); link.click(); }; image.src = source.src; return; }
  context.fillStyle = "#00462A"; context.font = "bold 18px sans-serif"; context.textAlign = "center"; context.fillText(item.name, 220, 285); context.fillText(item.assetNo || "", 220, 320); const link = document.createElement("a"); link.download = `${item.assetNo || "equipment"}-QR.png`; link.href = canvas.toDataURL("image/png"); link.click();
}

async function openAllEquipmentQrPrint() {
  closeDialog(elements.operatorDialog);
  elements.qrResult.innerHTML = `<div class="qr-bulk-print"><div class="qr-bulk-toolbar"><strong>전체 장비 QR</strong><button class="primary-button" id="qrBulkPrintButton" type="button">전체 인쇄</button></div><div class="qr-bulk-grid" id="qrBulkGrid"></div></div>`;
  openDialog(elements.qrDialog);
  try {
    const QRCode = await loadQrGeneratorLibrary();
    const grid = document.querySelector("#qrBulkGrid");
    equipment.forEach((item) => { const card = document.createElement("article"); card.className = "qr-bulk-item"; card.innerHTML = `<div class="qr-bulk-code"></div><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.assetNo || "")}</span>`; grid.appendChild(card); new QRCode(card.querySelector(".qr-bulk-code"), { text: `${window.location.origin}${window.location.pathname}#qr=${item.id}`, width: 150, height: 150, colorDark: "#00462A", colorLight: "#ffffff" }); });
  } catch (_) { document.querySelector("#qrBulkGrid").innerHTML = `<p class="form-error">QR 생성 라이브러리를 불러오지 못했습니다.</p>`; }
  document.querySelector("#qrBulkPrintButton")?.addEventListener("click", () => window.print());
}

async function openReturnWorkspace(profile, preselectedIds = []) {
  await equipmentInitialization;
  let history = [];
  const adapter = window.BorrowbomSupabase;
  if (adapter && adapter.isReady()) {
    try {
      const requestIds = [...new Set(state.applications
        .filter((entry) => entry.remoteRequestId
          && String(entry.requesterEmail || "").trim().toLowerCase() === String(profile.email || "").trim().toLowerCase()
          && String(entry.studentNumber || "").trim().toUpperCase() === String(profile.studentNumber || "").trim().toUpperCase())
        .map((entry) => entry.remoteRequestId))];
      const result = requestIds.length ? await adapter.listStudentRentalRequests(profile, requestIds) : { data: [], error: null };
      if (!result.error && Array.isArray(result.data)) {
        history = result.data.filter((request) => request.request_type === "대여").flatMap((request) => (request.rental_request_items || [])
          .filter((item) => !item.returned_at && !item.return_requested_at && (item.checked_out_at || ["renting", "return_hold"].includes(normalizeRentalStatus(request.status))))
          .map((item) => ({
            equipmentId: item.equipment_id, assetNo: item.asset_no_snapshot, name: item.equipment_name_snapshot,
            startDate: request.start_date, endDate: request.end_date, status: item.checked_out_at ? "renting" : normalizeRentalStatus(request.status), requestId: request.id
          })));
      }
    } catch (_) { /* Show matching local rentals if the remote read is unavailable. */ }
  }
  const localHistory = state.applications
    .filter((application) => (application.requestType || "대여") === "대여"
      && normalizeRentalStatus(application.status) === "renting"
      && !application.returnedAt && !application.returnRequestedAt && application.returnReviewStatus !== "return_hold"
      && String(application.requesterEmail || "").trim().toLowerCase() === String(profile.email || "").trim().toLowerCase()
      && String(application.studentNumber || "").trim().toUpperCase() === String(profile.studentNumber || "").trim().toUpperCase()
      && String(application.requesterName || "").trim() === String(profile.name || "").trim())
    .map((application) => ({
      equipmentId: application.equipmentId, assetNo: application.assetNo, name: application.name,
      startDate: application.startDate, endDate: application.endDate, status: "renting",
      requestId: application.remoteRequestId || application.requestId || application.id
    }));
  const remoteIds = new Set(history.map((entry) => entry.equipmentId));
  history = [...history, ...localHistory.filter((entry) => !remoteIds.has(entry.equipmentId))];
  history.sort((a, b) => String(a.endDate || "").localeCompare(String(b.endDate || "")));
  returnHistory = history;
  returnProfile = profile;
  returnSelectedIds = preselectedIds;
  renderReturn(history, profile, preselectedIds);
  openDialog(elements.returnDialog);
}

function renderReturn(history = [], profile = {}, preselectedIds = []) {
  const entries = history;
  elements.returnDialog.classList.toggle("return-empty-state", entries.length === 0);
  const returnSubmitButton = elements.returnDialog.querySelector("#returnSubmitButton");
  const countNode = elements.returnDialog.querySelector("#returnSelectedCount");
  if (!entries.length) {
    elements.returnBody.innerHTML = `<p class="return-history-empty" role="status">현재 반납할 수 있는 본인 대여 장비가 없습니다.</p>`;
    if (countNode) countNode.textContent = "0";
    if (returnSubmitButton) returnSubmitButton.disabled = true;
    return;
  }
  const equipmentOptions = entries.map((entry) => {
    const item = equipment.find((candidate) => candidate.id === entry.equipmentId);
    const matches = `${entry.name || ""} ${entry.assetNo || ""} ${item?.category || ""}`.toLocaleLowerCase("ko-KR");
    return `<label class="equipment-card return-picker-card" data-return-search-text="${escapeHtml(matches)}"><input type="checkbox" name="equipmentIds" value="${escapeHtml(entry.equipmentId)}" data-return-item ${preselectedIds.includes(entry.equipmentId) ? "checked" : ""} /><div class="card-visual" style="--visual-bg:${escapeHtml(item?.color || "#f3f6f3")}"><img class="equipment-photo" src="${escapeHtml(imageUrlForEquipment(item || entry))}" alt="${escapeHtml(entry.name)} 장비 사진" loading="lazy" /></div><div class="card-body"><span class="model-category">${escapeHtml(item?.category || "장비")}</span><h3>${escapeHtml(entry.name || item?.name || "장비")}</h3><p class="card-code">${escapeHtml(entry.assetNo || "식별번호 미등록")}</p><p class="return-card-date">반납 예정 ${formatDate(entry.endDate)}</p><span class="return-card-check-label">반납할 장비 선택</span></div></label>`;
  }).join("");
  elements.returnBody.innerHTML = `<div class="return-student-context"><strong>${escapeHtml(profile.name || "학생")}님의 반납 신청</strong><span>대여 중인 장비 ${history.length}개 · 반납할 장비를 선택하고 구성품을 확인해주세요.</span></div>
    <div class="picker-toolbar return-picker-toolbar"><label class="sr-only" for="returnEquipmentSearch">장비명 또는 식별번호 검색</label><input type="search" id="returnEquipmentSearch" placeholder="장비명 또는 식별번호 검색" /><button class="secondary-button picker-qr-button" type="button" data-return-qr><svg class="qr-icon" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM19 18h2v3h-2zM18 14h3v2h-3z"/></svg>QR로 담기</button></div>
    ${history.length ? "" : `<div class="return-history-empty">현재 반납할 수 있는 본인 대여 장비가 없습니다.</div>`}<form id="returnForm" novalidate>
    <div class="return-equipment return-multi-list"><div class="return-list-heading"><label class="return-list-label">반납할 장비 <span aria-hidden="true">*</span></label><label class="return-select-all"><input id="returnSelectAll" type="checkbox" /> 전체 선택</label></div><div class="equipment-grid equipment-picker-grid return-picker-grid">${equipmentOptions}</div><p class="return-no-search-results" hidden>검색 결과가 없습니다.</p></div>
    <div id="returnComponents" class="component-checklist" aria-live="polite"></div>
    <div class="student-fields">
      <div class="field"><label for="returnerName">이름 <span aria-hidden="true">*</span></label><input id="returnerName" name="requesterName" type="text" autocomplete="name" value="${escapeHtml(profile.name || "")}" required /></div>
      <div class="field"><label for="returnerPhone">전화번호 <span aria-hidden="true">*</span></label><input id="returnerPhone" name="requesterPhone" type="tel" inputmode="tel" autocomplete="tel" value="${escapeHtml(profile.phone || "")}" placeholder="010-0000-0000" required /></div>
      <div class="field"><label for="returnerEmail">학교 이메일 <span aria-hidden="true">*</span></label><input id="returnerEmail" name="requesterEmail" type="email" inputmode="email" value="${escapeHtml(profile.email || "")}" placeholder="name@ewhain.net 또는 name@ewha.ac.kr" required /></div>
      <div class="field"><label for="returnerStudentNumber">학번 <span aria-hidden="true">*</span></label><input id="returnerStudentNumber" name="studentNumber" type="text" inputmode="text" pattern="[A-Za-z0-9]{4,20}" minlength="4" maxlength="20" value="${escapeHtml(profile.studentNumber || "")}" placeholder="영문·숫자 4~20자" required /></div>
    </div>
    <p class="form-error" id="returnError" role="alert"></p>
  </form>`;
  const form = elements.returnBody.querySelector("#returnForm");
  const renderComponents = () => {
    const selected = [...form.querySelectorAll("[data-return-item]:checked")].map((checkbox) => equipment.find((entry) => entry.id === checkbox.value)).filter(Boolean);
    elements.returnBody.querySelector("#returnComponents").innerHTML = selected.length ? `<div class="return-components-toolbar"><strong>반납 구성품 확인</strong><label><input type="checkbox" data-return-components-select-all /> 전체 선택</label></div>${selected.map((item) => (item.components || []).length ? `<div class="return-component-group"><strong>${escapeHtml(item.name)} 구성품</strong>${item.components.map((component, index) => `<label><input type="checkbox" data-return-component name="component-${item.id}-${index}" value="${escapeHtml(component)}" /> <span>${escapeHtml(component)}</span></label>`).join("")}</div>` : `<div class="return-component-group"><strong>${escapeHtml(item.name)}</strong><label><input type="checkbox" data-return-component name="component-${item.id}-empty" /> 구성품 없음 확인</label></div>`).join("")}` : `<p class="return-components-hint">장비를 선택하면 구성품 확인 항목이 나타납니다.</p>`;
    const componentChecks = [...elements.returnBody.querySelectorAll("[data-return-component]")];
    const componentSelectAll = elements.returnBody.querySelector("[data-return-components-select-all]");
    componentSelectAll?.addEventListener("change", () => { componentChecks.forEach((checkbox) => { checkbox.checked = componentSelectAll.checked; }); });
    componentChecks.forEach((checkbox) => checkbox.addEventListener("change", () => { if (componentSelectAll) componentSelectAll.checked = componentChecks.length > 0 && componentChecks.every((item) => item.checked); }));
  };
  const selectAll = form.querySelector("#returnSelectAll");
  const updateReturnSubmitButton = () => {
    const count = form.querySelectorAll("[data-return-item]:checked").length;
    if (countNode) countNode.textContent = String(count);
    if (returnSubmitButton) returnSubmitButton.disabled = count === 0;
  };
  selectAll.checked = entries.length > 0 && entries.every((entry) => preselectedIds.includes(entry.equipmentId));
  removeEnglishSectionKickers(elements.returnBody);
  if (preselectedIds.length) renderComponents();
  updateReturnSubmitButton();
  selectAll?.addEventListener("change", () => { form.querySelectorAll("[data-return-item]").forEach((checkbox) => { checkbox.checked = selectAll.checked; }); renderComponents(); updateReturnSubmitButton(); });
  form.querySelectorAll("[data-return-item]").forEach((checkbox) => checkbox.addEventListener("change", () => { selectAll.checked = [...form.querySelectorAll("[data-return-item]")].every((item) => item.checked); renderComponents(); updateReturnSubmitButton(); }));
  form.querySelectorAll("[data-return-item]").forEach((checkbox) => checkbox.addEventListener("change", () => { returnSelectedIds = [...form.querySelectorAll("[data-return-item]:checked")].map((item) => item.value); }));
  elements.returnBody.querySelector("#returnEquipmentSearch")?.addEventListener("input", (event) => {
    const query = event.currentTarget.value.trim().toLocaleLowerCase("ko-KR");
    let visible = 0;
    elements.returnBody.querySelectorAll("[data-return-search-text]").forEach((card) => { const show = !query || card.dataset.returnSearchText.includes(query); card.hidden = !show; if (show) visible += 1; });
    elements.returnBody.querySelector(".return-no-search-results").hidden = visible > 0;
  });
  elements.returnBody.querySelector("[data-return-qr]")?.addEventListener("click", () => {
    returnSelectedIds = [...form.querySelectorAll("[data-return-item]:checked")].map((item) => item.value);
    qrReturning = true;
    qrAutoAdd = false;
    closeDialog(elements.returnDialog);
    document.querySelector(".qr-intro").textContent = "대여 중인 장비의 QR을 스캔하거나 사진을 선택해 반납할 장비를 확인하세요.";
    openQrDialog();
  });
  if (scannedEquipmentId) form.querySelector(`[data-return-item][value="${CSS.escape(scannedEquipmentId)}"]`)?.click();
  form.addEventListener("submit", submitReturn);
}

async function submitReturn(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const error = form.querySelector("#returnError");
  const selectedIds = [...form.querySelectorAll("[data-return-item]:checked")].map((checkbox) => checkbox.value);
  const selectedItems = selectedIds.map((id) => equipment.find((entry) => entry.id === id)).filter(Boolean);
  const validation = getStudentValidation();
  const name = validation.validateName(form.elements.requesterName.value);
  const phone = validation.validatePhone(form.elements.requesterPhone.value);
  const email = validation.validateEmail(form.elements.requesterEmail.value);
  const studentNumber = validation.validateStudentNumber(form.elements.studentNumber.value);
  const checks = [...form.querySelectorAll("[data-return-component]")];
  const componentsChecked = checks.length > 0 && checks.every((checkbox) => checkbox.checked);
  const firstError = [name, phone, email, studentNumber].find((result) => !result.valid);
  if (!selectedItems.length || !componentsChecked || firstError) {
    error.textContent = firstError ? firstError.message : (!selectedItems.length ? "반납할 장비를 하나 이상 선택해주세요." : "모든 구성품을 확인한 뒤 반납 신청해주세요.");
    return;
  }
  returnProfile = { ...(returnProfile || readStudentProfile() || {}), name: name.value, phone: phone.value, email: email.value, studentNumber: studentNumber.value };
  writeStorage(studentProfileKey, returnProfile);
  const submitButton = elements.returnDialog.querySelector(".return-submit");
  submitButton.disabled = true;
  const adapter = window.BorrowbomSupabase;
  const sourceRequestId = returnHistory.find((entry) => selectedIds.includes(entry.equipmentId))?.requestId || null;
  if (adapter && adapter.isReady()) {
    const remoteResult = await adapter.createRentalRequest({
      requestType: "반납", sourceRequestId, purpose: `${selectedItems.map((item) => item.name).join(", ")} 반납 신청`, requesterName: name.value, requesterPhone: phone.value,
      requesterEmail: email.value, studentNumber: studentNumber.value, startDate: new Date().toISOString().slice(0, 10),
      endDate: new Date().toISOString().slice(0, 10), returnComponentsConfirmed: true,
      items: selectedItems.map((item) => ({ equipmentId: item.id, assetNo: item.assetNo, name: item.name }))
    });
    if (remoteResult.error) {
      submitButton.disabled = false;
      const message = String(remoteResult.error.message || "");
      error.textContent = message.includes("실제 대여 중이 아닌 장비")
        ? "출고 기록이 누락된 기존 대여 장비가 포함되어 있어 신청을 처리하지 못했습니다. 목록을 새로고침한 뒤 다시 시도해주세요."
        : message || "반납 신청을 저장하지 못했어요. 잠시 후 다시 시도해주세요.";
      return;
    }
  }
  const timestamp = Date.now();
  const applications = selectedItems.map((item, index) => ({ id: `RETURN-${timestamp}-${index}`, equipmentId: item.id, category: item.category, name: item.name, symbol: symbolForCategory(item.category), color: item.color, assetNo: item.assetNo, requesterName: name.value, requesterPhone: phone.value, requesterEmail: email.value, studentNumber: studentNumber.value, purpose: "반납 신청", startDate: new Date().toISOString().slice(0, 10), endDate: new Date().toISOString().slice(0, 10), location: item.location, status: "applied", requestType: "반납", sourceRequestId, returnComponentsConfirmed: true, returnComponents: item.components || [], createdAt: new Date().toISOString() }));
  state.applications.filter((application) => selectedIds.includes(application.equipmentId) && (application.requestType || "대여") === "대여").forEach((application) => { application.returnReviewStatus = "return_hold"; application.returnRequestedAt = new Date().toISOString(); });
  state.applications = [...applications, ...state.applications];
  writeStorage(storageKeys.applications, state.applications);
  renderRentals();
  closeDialog(elements.returnDialog);
  showToast(`${selectedItems.length}개 장비의 반납 신청이 접수되었어요.`);
}

function getStudentValidation() {
  if (window.BorrowbomStudentValidation) return window.BorrowbomStudentValidation;
  return {
    validateName(value) {
      const normalized = String(value || "").trim().replace(/[\s]+/g, " ");
      const valid = normalized.length >= 2;
      return { valid, value: normalized, message: valid ? "" : "이름을 2자 이상 입력해주세요." };
    },
    validatePhone(value) {
      const normalized = String(value || "").replace(/[^0-9]/g, "");
      const valid = /^[0-9]{9,11}$/.test(normalized);
      return { valid, value: normalized, message: valid ? "" : "전화번호를 숫자 9~11자리로 입력해주세요." };
    },
    validateEmail(value) {
      const normalized = String(value || "").trim().toLowerCase();
      const valid = /^[^@\s]+@(ewhain\.net|ewha\.ac\.kr)$/.test(normalized);
      return { valid, value: normalized, message: valid ? "" : "이화 학교 이메일(@ewhain.net 또는 @ewha.ac.kr)을 입력해주세요." };
    },
    validateStudentNumber(value) {
      const normalized = String(value || "").trim().toUpperCase();
      const valid = /^[A-Z0-9]{4,20}$/.test(normalized);
      return { valid, value: normalized, message: valid ? "" : "학번은 앞뒤 공백 없이 영문·숫자 4~20자로 입력해주세요." };
    }
  };
}

function validateStudentFields(form, showMessage) {
  const validation = getStudentValidation();
  const nameResult = validation.validateName(form.elements.requesterName.value);
  const phoneResult = validation.validatePhone(form.elements.requesterPhone.value);
  const emailResult = validation.validateEmail(form.elements.requesterEmail.value);
  const numberResult = validation.validateStudentNumber(form.elements.studentNumber.value);
  const error = form.querySelector("#studentError");
  const nameInput = form.elements.requesterName;
  const phoneInput = form.elements.requesterPhone;
  const emailInput = form.elements.requesterEmail;
  const numberInput = form.elements.studentNumber;
  nameInput.setAttribute("aria-invalid", String(!nameResult.valid));
  phoneInput.setAttribute("aria-invalid", String(!phoneResult.valid));
  emailInput.setAttribute("aria-invalid", String(!emailResult.valid));
  numberInput.setAttribute("aria-invalid", String(!numberResult.valid));
  if (showMessage) {
    const firstError = [nameResult, phoneResult, emailResult, numberResult].find((result) => !result.valid);
    error.textContent = firstError ? firstError.message : "";
  }
  return { valid: nameResult.valid && phoneResult.valid && emailResult.valid && numberResult.valid, nameValid: nameResult.valid, phoneValid: phoneResult.valid, emailValid: emailResult.valid, studentNumberValid: numberResult.valid, name: nameResult.value, phone: phoneResult.value, email: emailResult.value, studentNumber: numberResult.value };
}

async function submitApplication(event) {
  event.preventDefault();
  if (event.currentTarget.dataset.saving === "true") return;
  const purpose = event.currentTarget.elements.purpose.value.trim();
  const error = event.currentTarget.querySelector("#purposeError");
  if (!purpose.length) {
    error.textContent = "이용 목적을 입력해주세요.";
    event.currentTarget.elements.purpose.focus();
    return;
  }
  const studentDetails = validateStudentFields(event.currentTarget, true);
  if (!studentDetails.valid) {
    if (!studentDetails.name) event.currentTarget.elements.requesterName.focus();
    else if (!studentDetails.phone) event.currentTarget.elements.requesterPhone.focus();
    else if (!studentDetails.email) event.currentTarget.elements.requesterEmail.focus();
    else if (!studentDetails.studentNumber) event.currentTarget.elements.studentNumber.focus();
    return;
  }
  if (!event.currentTarget.dataset.confirmed) {
    pendingApplicationForm = event.currentTarget;
    const confirmationItems = state.cart.map((entry) => {
      const item = equipment.find((equipmentItem) => equipmentItem.id === entry.equipmentId);
      if (!item) return "";
      return `<article class="confirm-equipment-row"><img src="${escapeHtml(imageUrlForEquipment(item))}" alt="" /><div><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.assetNo || "")}</span><small>${formatDate(entry.startDate)} ~ ${formatDate(entry.endDate)}</small></div></article>`;
    }).filter(Boolean).join("");
    const confirmList = elements.rentalConfirmDialog?.querySelector("#confirmEquipmentList");
    if (confirmList) confirmList.innerHTML = confirmationItems || '<p class="approval-empty">확인할 장비가 없습니다.</p>';
    const confirmText = elements.rentalConfirmDialog?.querySelector(".confirm-body p");
    if (confirmText) confirmText.textContent = "신청할 장비와 대여 기간을 확인해주세요.";
    const confirmError = elements.rentalConfirmDialog?.querySelector("#confirmRentalError");
    if (confirmError) confirmError.textContent = "";
    openRentalConfirmation();
    return;
  }
  const submitButton = event.currentTarget.querySelector(".submit-application");
  submitButton.disabled = true;
  submitButton.textContent = "신청 중…";
  const requestItems = state.cart.map((entry) => ({
    ...entry,
    item: equipment.find((equipmentItem) => equipmentItem.id === entry.equipmentId)
  })).filter((entry) => entry.item);
  const adapter = window.BorrowbomSupabase;
  const confirmError = elements.rentalConfirmDialog?.querySelector("#confirmRentalError");
  const confirmButton = document.querySelector("#confirmRentalButton");
  const showSaveError = (message) => {
    event.currentTarget.dataset.saving = "false";
    submitButton.disabled = false;
    submitButton.textContent = "대여 신청 완료하기";
    error.textContent = message;
    if (confirmError && elements.rentalConfirmDialog.open) confirmError.textContent = message;
    if (confirmButton) { confirmButton.disabled = false; confirmButton.removeAttribute("aria-busy"); confirmButton.textContent = "확인하고 신청하기"; }
  };
  if (!requestItems.length) {
    showSaveError("대여 바구니에 신청할 장비가 없습니다. 장비를 다시 담아주세요.");
    return;
  }
  if (!adapter?.isReady()) {
    showSaveError("Supabase 연결이 준비되지 않아 신청을 저장하지 못했어요. 인터넷 연결을 확인하고 다시 시도해주세요.");
    return;
  }
  const startDate = requestItems.map((entry) => entry.startDate).sort()[0];
  const endDate = requestItems.map((entry) => entry.endDate).sort().slice(-1)[0];
  const requestId = event.currentTarget.dataset.requestId || (crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => { const random = Math.random() * 16 | 0; return (char === "x" ? random : random & 3 | 8).toString(16); }));
  event.currentTarget.dataset.requestId = requestId;
  event.currentTarget.dataset.saving = "true";
  const submitStartedAt = Date.now();
  let remoteRequestId = null;
  try {
    const remoteResult = await adapter.createRentalRequest({
      requestId,
      purpose,
      requesterName: studentDetails.name,
      requesterPhone: studentDetails.phone,
      requesterEmail: studentDetails.email,
      studentNumber: studentDetails.studentNumber,
      startDate,
      endDate,
      items: requestItems.map((entry) => ({ equipmentId: entry.item.id, assetNo: entry.item.assetNo || entry.assetNo || entry.item.id, name: entry.item.name }))
    });
    if (remoteResult.error) {
      const code = remoteResult.error.code || "";
      console.error("Supabase rental request save failed", { code, message: remoteResult.error.message });
      showSaveError(code === "TIMEOUT" ? "응답이 늦어 신청 여부를 확인하지 못했어요. 입력 내용은 유지되며, 다시 시도하면 같은 신청 번호로 확인합니다." : code === "23P01" ? "선택한 장비가 해당 기간에 이미 예약되어 있어요. 대여 날짜를 바꾸거나 바구니에서 장비를 다시 선택해주세요." : code === "42501" ? "신청 저장 권한을 확인할 수 없습니다. 입력 내용은 유지되니 잠시 후 다시 시도해주세요." : "신청을 저장하지 못했어요. 입력 내용은 유지되니 다시 시도해주세요.");
      return;
    }
    remoteRequestId = remoteResult.data && remoteResult.data.id;
  } catch (saveError) {
    console.error("Supabase rental request save failed", saveError);
    showSaveError("Supabase 연결 중 문제가 생겨 신청을 저장하지 못했어요. 신청 내용은 유지되니 다시 시도해주세요.");
    return;
  }
  const timestamp = Date.now();
  const newApplications = requestItems.map((entry, index) => {
    const item = equipment.find((equipmentItem) => equipmentItem.id === entry.equipmentId);
    return {
      id: `APP-${timestamp}-${index}`,
      equipmentId: item.id, category: item.category, name: item.name, symbol: symbolForCategory(item.category), color: item.color,
      assetNo: item.assetNo || entry.assetNo || item.id,
      remoteRequestId, requesterName: studentDetails.name, requesterPhone: studentDetails.phone, requesterEmail: studentDetails.email, studentNumber: studentDetails.studentNumber,
      startDate: entry.startDate, endDate: entry.endDate, purpose,
      location: item.location, status: "applied", requestType: "대여", createdAt: new Date().toISOString()
    };
  });
  state.applications = [...newApplications, ...state.applications];
  event.currentTarget.dataset.saving = "false";
  delete event.currentTarget.dataset.requestId;
  delete event.currentTarget.dataset.confirmed;
  pendingApplicationForm = null;
  state.cart = [];
  writeStorage(storageKeys.applications, state.applications);
  writeStorage(storageKeys.cart, state.cart);
  updateBasketCount();
  renderRentals();
  console.info("[rental-submit] ui-updated", { elapsedMs: Date.now() - submitStartedAt });
  closeDialog(elements.rentalConfirmDialog);
  closeDialog(elements.basketDialog);
  document.querySelector("#my-rentals").scrollIntoView({ behavior: "smooth", block: "start" });
  const mailNotice = `알림 메일은 ${studentDetails.email}로 notification_outbox에 기록되어 Edge Function이 발송해요.`;
  showToast(`대여 신청 ${newApplications.length}건이 접수되었어요. ${mailNotice}`);
}

function openExtensionDialog(rentalId) {
  const rental = state.applications.find((entry) => entry.id === rentalId);
  if (!rental || !["approved", "renting"].includes(rental.status)) return;
  pendingExtensionRental = rental;
  const input = elements.extensionDialog.querySelector("#extensionEndDate");
  input.min = toLocalIso(addDays(new Date(`${rental.endDate}T00:00:00`), 1));
  input.max = toLocalIso(addDays(new Date(`${rental.endDate}T00:00:00`), 14));
  input.value = input.min;
  elements.extensionDialog.querySelector("#extensionCurrentDate").textContent = `${rental.name} · 현재 반납일 ${formatDate(rental.endDate)}`;
  elements.extensionDialog.querySelector("#extensionError").textContent = "";
  openDialog(elements.extensionDialog);
}

function submitExtensionRequest(event) {
  event.preventDefault();
  if (!pendingExtensionRental) return;
  const form = event.currentTarget;
  const endDate = form.elements.endDate.value;
  const reason = form.elements.reason.value.trim();
  const error = form.querySelector("#extensionError");
  if (!endDate || endDate <= pendingExtensionRental.endDate) { error.textContent = "현재 반납일 이후 날짜를 선택해주세요."; return; }
  // Only the requested hand-in date must be an open day. An extension may
  // span a weekend or holiday when the actual return date is a business day.
  if (isClosedDate(endDate)) { error.textContent = "선택한 반납일이 주말 또는 지정 휴무일입니다. 다른 날짜를 선택해주세요."; return; }
  const requests = readStorage(storageKeys.extensions, []);
  if (requests.some((entry) => entry.rentalId === pendingExtensionRental.id && entry.status === "pending")) { error.textContent = "이미 연장 신청이 접수되어 있습니다."; return; }
  requests.unshift({ id: `EXT-${Date.now()}`, rentalId: pendingExtensionRental.id, requesterName: pendingExtensionRental.requesterName, requesterEmail: pendingExtensionRental.requesterEmail, studentNumber: pendingExtensionRental.studentNumber, equipmentName: pendingExtensionRental.name, assetNo: pendingExtensionRental.assetNo, currentEndDate: pendingExtensionRental.endDate, requestedEndDate: endDate, reason, status: "pending", createdAt: new Date().toISOString() });
  writeStorage(storageKeys.extensions, requests);
  closeDialog(elements.extensionDialog); pendingExtensionRental = null; renderRentals(); showToast("연장 신청이 접수되었습니다. 운영자 승인 후 반영됩니다.");
}

function rentalRequestGroupKey(rental) {
  if (rental.remoteRequestId) return `request:${rental.remoteRequestId}`;
  if (rental.requestId) return `request:${rental.requestId}`;
  const localIdMatch = String(rental.id || "").match(/^(APP|RETURN)-(\d+)-\d+$/);
  return localIdMatch ? `local:${localIdMatch[1]}-${localIdMatch[2]}` : `local:${rental.id}`;
}

async function cancelRentalGroup(groupKey) {
  const profile = readStudentProfile();
  const groupItems = state.applications.filter((rental) =>
    (rental.requestType || "대여") === "대여" && rentalRequestGroupKey(rental) === groupKey
  );
  if (!profile || !groupItems.length) return;
  const canCancel = groupItems.every((rental) =>
    ["applied", "approved", "신청", "승인", "수령 대기"].includes(rental.status)
    && !rental.checkedOutAt && !rental.returnedAt
  );
  if (!canCancel) {
    showToast("장비 수령 처리가 시작된 신청은 취소할 수 없습니다.");
    return;
  }
  const equipmentNames = groupItems.map((rental) => `${rental.name || "장비"} (${rental.assetNo || "관리번호 미등록"})`).join("\n");
  if (!window.confirm(`이 신청 건의 장비 ${groupItems.length}개를 모두 취소할까요?\n\n${equipmentNames}`)) return;
  const requestId = groupItems[0].remoteRequestId;
  const adapter = window.BorrowbomSupabase;
  if (requestId) {
    if (!adapter?.isReady()) {
      showToast("Supabase 연결을 확인한 뒤 다시 시도해주세요.");
      return;
    }
    const result = await adapter.cancelStudentRentalRequest(requestId, profile);
    if (result?.error) {
      const code = result.error.code || "";
      showToast(code === "42501"
        ? "신청자 정보가 확인되지 않아 취소하지 못했습니다. 본인 계정으로 다시 로그인해주세요."
        : code === "22023"
          ? result.error.message || "현재 상태에서는 신청을 취소할 수 없습니다."
          : "신청 취소에 실패했습니다. 잠시 후 다시 시도해주세요.");
      return;
    }
  }
  state.applications.forEach((rental) => {
    if ((rental.requestType || "대여") === "대여" && rentalRequestGroupKey(rental) === groupKey) {
      rental.status = "cancelled";
      rental.requestStatus = "취소";
    }
  });
  writeStorage(storageKeys.applications, state.applications);
  renderRentals();
  if (document.querySelector("#rentalsDialog")?.open) copySectionIntoModal("#my-rentals", document.querySelector("#rentalsDialogBody"));
  showToast("대여 신청을 취소했습니다.");
}

function renderRentals() {
  const profile = readStudentProfile();
  document.body.classList.toggle("student-authenticated", Boolean(profile));
  document.querySelectorAll("#rentButton, #mobileRentButton").forEach((button) => {
    const label = button.querySelector("span");
    if (label) label.textContent = profile ? "대여하기" : "대여하기 (로그인)";
    else button.textContent = profile ? "대여하기" : "대여하기 (로그인)";
  });
  if (elements.profileSummary) {
    elements.profileSummary.hidden = !profile;
    elements.profileSummary.innerHTML = profile ? `<strong>${escapeHtml(profile.name || "")}님 안녕하세요</strong><span>${escapeHtml(profile.studentNumber || "")}</span><small>${escapeHtml(profile.email || "")}</small>` : "";
  }
  if (elements.headerProfile) {
    elements.headerProfile.hidden = !profile;
    elements.headerProfile.innerHTML = profile ? `<span>${escapeHtml(profile.name || "")}님</span><button class="header-logout" type="button">로그아웃</button>` : "";
  }
  elements.headerProfile?.querySelector(".header-logout")?.addEventListener("click", () => {
    void window.BorrowbomSupabase?.client?.auth.signOut();
    localStorage.removeItem(studentProfileKey);
    closeDialog(elements.equipmentPickerDialog); closeDialog(elements.basketDialog); closeDialog(elements.returnDialog);
    renderRentals(); showToast("로그아웃되었습니다.");
  });
  if (!profile) {
    elements.rentalList.innerHTML = `<div class="rental-empty">대여 목록을 확인하려면 먼저 대여하기 또는 반납하기에서 학생 확인을 완료해주세요.</div>`;
    return;
  }
  const email = String(profile.email || "").trim().toLowerCase();
  const studentNumber = String(profile.studentNumber || "").trim().toUpperCase();
  const name = String(profile.name || "").trim();
  const rentals = state.applications.filter((rental) =>
    (rental.requestType || "대여") === "대여" &&
    String(rental.requesterEmail || "").trim().toLowerCase() === email &&
    String(rental.studentNumber || "").trim().toUpperCase() === studentNumber &&
    String(rental.requesterName || "").trim() === name
  ).map((rental) => ({ ...rental, status: normalizeRentalStatus(rental.status) }));
  const extensionRequests = readStorage(storageKeys.extensions, []);
  const returnRequests = state.applications.filter((request) =>
    request.requestType === "반납" && normalizeRentalStatus(request.status) !== "returned"
  );
  const today = toLocalIso(new Date());
  const getRentalState = (rental) => {
    // A stale cached return-request row must never override the authoritative
    // completed status of the corresponding rental item.
    if (["returned", "rejected", "cancelled"].includes(rental.status)) {
      return { label: ({ returned: "반납 완료", rejected: "신청 거절", cancelled: "신청 취소" })[rental.status], key: rental.status };
    }
    if (rental.status === "renting" && rental.endDate < today) return { label: "연체", key: "overdue" };
    if (returnRequests.some((request) => request.equipmentId === rental.equipmentId && request.requesterEmail === rental.requesterEmail && ["applied", "신청", "보류", "return_hold"].includes(request.status))) return { label: "반납 심사 중", key: "return-review" };
    if (extensionRequests.some((request) => request.rentalId === rental.id && request.status === "pending")) return { label: "연장 심사 중", key: "extension-review" };
    return { label: ({ applied: "신청 대기", approved: "수령 대기", renting: "대여 중", returned: "반납 완료", rejected: "신청 거절", cancelled: "신청 취소" })[rental.status] || statusLabels[rental.status] || rental.status, key: rental.status };
  };
  const terminalStatuses = ["returned", "rejected", "cancelled"];
  const grouped = new Map();
  rentals.forEach((rental) => {
    const groupKey = rentalRequestGroupKey(rental);
    if (!grouped.has(groupKey)) grouped.set(groupKey, { key: groupKey, remoteRequestId: rental.remoteRequestId || null, items: [] });
    grouped.get(groupKey).items.push(rental);
  });
  const groups = [...grouped.values()].map((group) => {
    group.items.sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), "ko"));
    group.isPast = group.items.every((rental) => terminalStatuses.includes(rental.status));
    group.priority = group.items.reduce((priority, rental) => {
      const displayState = getRentalState(rental);
      if (displayState.key === "overdue") return Math.min(priority, 0);
      if (rental.status === "renting") {
        const days = Math.ceil((new Date(`${rental.endDate}T00:00:00`) - new Date(`${today}T00:00:00`)) / 86400000);
        if (days <= 3) return Math.min(priority, 1);
        return Math.min(priority, 2);
      }
      if (rental.status === "approved") return Math.min(priority, 3);
      if (["applied", "신청"].includes(rental.status)) return Math.min(priority, 4);
      return Math.min(priority, 5);
    }, 5);
    return group;
  });
  const activeGroups = groups.filter((group) => !group.isPast);
  const pastGroups = groups.filter((group) => group.isPast);
  const statusCounts = {
    applied: rentals.filter((rental) => ["applied", "신청"].includes(rental.status)).length,
    approved: rentals.filter((rental) => rental.status === "approved").length,
    renting: rentals.filter((rental) => rental.status === "renting").length,
    due: rentals.filter((rental) => {
      if (rental.status !== "renting") return false;
      const days = Math.ceil((new Date(`${rental.endDate}T00:00:00`) - new Date(`${today}T00:00:00`)) / 86400000);
      return days >= 0 && days <= 3;
    }).length
  };
  const statusOptions = [
    ["all", "전체 상태"], ["applied", "신청 대기"], ["approved", "수령 대기"],
    ["renting", "대여 중"], ["due", "반납 임박"], ["overdue", "연체"],
    ["extension-review", "연장 심사 중"], ["return-review", "반납 심사 중"],
    ["returned", "반납 완료"], ["rejected", "거절"], ["cancelled", "취소"]
  ];
  const tabGroups = rentalsViewTab === "active" ? activeGroups : pastGroups;
  const matchesFilter = (group) => rentalsStatusFilter === "all" || group.items.some((rental) => {
    const displayState = getRentalState(rental);
    if (rentalsStatusFilter === "due") {
      const days = Math.ceil((new Date(`${rental.endDate}T00:00:00`) - new Date(`${today}T00:00:00`)) / 86400000);
      return rental.status === "renting" && displayState.key !== "overdue" && days >= 0 && days <= 3;
    }
    return displayState.key === rentalsStatusFilter || rental.status === rentalsStatusFilter || (rentalsStatusFilter === "applied" && rental.status === "신청");
  });
  const visibleGroups = tabGroups.filter(matchesFilter).sort((a, b) => a.priority - b.priority || String(a.items[0]?.endDate || "").localeCompare(String(b.items[0]?.endDate || "")));
  const renderEquipmentRow = (rental) => {
    const linkedItem = equipment.find((item) => item.id === rental.equipmentId);
    const displayState = getRentalState(rental);
    const daysLeft = Math.ceil((new Date(`${rental.endDate}T00:00:00`) - new Date(`${today}T00:00:00`)) / 86400000);
    const timing = rental.status === "renting" ? daysLeft < 0 ? `연체 ${Math.abs(daysLeft)}일` : daysLeft <= 3 ? daysLeft === 0 ? "오늘 반납" : `반납 D-${daysLeft}` : "" : "";
    const linkedDisplay = linkedItem ? equipmentDisplayFields(linkedItem) : null;
    const modelName = linkedDisplay?.name || rental.modelName || rental.name || "장비";
    return `<article class="rental-equipment-row rental-state-${escapeHtml(displayState.key)}">
      <img class="rental-equipment-thumb" src="${escapeHtml(imageUrlForEquipment(linkedItem || rental))}" alt="" />
      <div class="rental-equipment-copy"><strong>${linkedItem ? `${escapeHtml(linkedItem.category)} · ` : ""}${escapeHtml(modelName)}</strong><span>관리번호 ${escapeHtml(rental.assetNo || linkedItem?.assetNo || "미등록")}</span></div>
      <div class="rental-equipment-state"><span class="status-chip ${escapeHtml(displayState.key)}">${escapeHtml(displayState.label)}</span>${timing ? `<small class="rental-countdown${daysLeft < 0 ? " is-overdue" : ""}">${timing}</small>` : ""}</div>
      <div class="rental-equipment-actions">
        ${["renting", "overdue", "extension-review"].includes(displayState.key) ? `${displayState.key !== "extension-review" ? `<button class="rental-extension-button" type="button" data-extension-rental="${escapeHtml(rental.id)}">연장</button>` : ""}<button class="rental-return-button" type="button" data-return-one="${escapeHtml(rental.equipmentId)}">반납 신청</button>` : ""}
        ${["returned", "rejected", "cancelled"].includes(rental.status) ? `<button class="rental-print-button" type="button" data-print-rental="${escapeHtml(rental.id)}">내역</button>` : ""}
        ${rental.returnReviewStatus ? `<small class="return-review-message">반납 ${rental.returnReviewStatus === "returned" ? "승인" : rental.returnReviewStatus === "rejected" ? "거절" : "보류"}${rental.returnReviewReason ? ` (${escapeHtml(rental.returnReviewReason)})` : ""}</small>` : ""}
      </div>
    </article>`;
  };
  const renderRequestCard = (group) => {
    const first = group.items[0];
    const groupDate = first.createdAt ? new Date(first.createdAt).toLocaleDateString("ko-KR", { year: "numeric", month: "numeric", day: "numeric" }) : "";
    const checkedOutCount = group.items.filter((rental) => Boolean(rental.checkedOutAt)).length;
    const stateSummary = checkedOutCount > 0 && checkedOutCount < group.items.length ? "일부 수령" : [...new Set(group.items.map((rental) => getRentalState(rental).label))].join(" · ");
    const expanded = rentalGroupExpansion.has(group.key) ? rentalGroupExpansion.get(group.key) : activeGroups[0]?.key === group.key;
    const pickupLocations = [...new Set(group.items.filter((rental) => rental.status === "approved").map((rental) => rental.location || equipment.find((item) => item.id === rental.equipmentId)?.location || "309호"))];
    const canCancelGroup = group.items.length > 0 && group.items.every((rental) =>
      ["applied", "approved"].includes(rental.status) && !rental.checkedOutAt && !rental.returnedAt
    );
    return `<details class="rental-request-card${group.priority === 0 ? " is-overdue" : group.priority === 1 ? " is-due-soon" : ""}" data-rental-group="${escapeHtml(group.key)}" ${expanded ? "open" : ""}>
      <summary class="rental-request-heading"><strong>대여 신청 <span>${group.items.length}개</span></strong><span class="rental-request-summary-meta"><span>${formatDate(first.startDate)} – ${formatDate(first.endDate)}</span>${groupDate ? `<small>${groupDate}</small>` : ""}<em>${escapeHtml(stateSummary)}</em></span></summary>
      <div class="rental-request-meta"><span><small>대여 기간</small><strong>${formatDate(first.startDate)} – ${formatDate(first.endDate)}</strong></span><span><small>이용 목적</small><strong>${escapeHtml(first.purpose || "대여 신청")}</strong></span></div>
      <div class="rental-equipment-list">${group.items.map(renderEquipmentRow).join("")}</div>
      ${pickupLocations.map((location) => `<button class="rental-pickup-button request-pickup-button" type="button" data-pickup-info="${escapeHtml(location)}">수령 안내 · ${escapeHtml(location)}</button>`).join("")}
      ${canCancelGroup ? `<div class="rental-request-footer"><span>이 신청 건의 장비 전체가 취소됩니다.</span><button class="rental-cancel-button" type="button" data-cancel-request="${escapeHtml(group.key)}">신청 취소</button></div>` : ""}
    </details>`;
  };
  const bulkReturn = activeGroups.flatMap((group) => group.items).filter((rental) => rental.status === "renting").length > 1 ? `<button class="bulk-return-button" type="button" data-return-bulk>여러 장비 일괄 반납 신청</button>` : "";
  elements.rentalList.innerHTML = `<div class="rental-summary-strip" aria-label="대여 현황 요약">
      <button type="button" data-rental-quick-filter="applied"><span>신청 대기</span><strong>${statusCounts.applied}<small>개</small></strong></button>
      <button type="button" data-rental-quick-filter="approved"><span>수령 대기</span><strong>${statusCounts.approved}<small>개</small></strong></button>
      <button type="button" data-rental-quick-filter="renting"><span>대여 중</span><strong>${statusCounts.renting}<small>개</small></strong></button>
      <button type="button" data-rental-quick-filter="due"><span>반납 임박</span><strong>${statusCounts.due}<small>개</small></strong></button>
    </div>
    <div class="rental-view-toolbar"><div class="rental-view-tabs" role="tablist" aria-label="대여 내역 구분"><button type="button" role="tab" aria-selected="${rentalsViewTab === "active"}" data-rentals-tab="active">진행 중 <span>${activeGroups.length}건</span></button><button type="button" role="tab" aria-selected="${rentalsViewTab === "past"}" data-rentals-tab="past">지난 대여 <span>${pastGroups.length}건</span></button></div><select aria-label="상태별 필터" data-rental-status-filter>${statusOptions.map(([value, label]) => `<option value="${value}"${rentalsStatusFilter === value ? " selected" : ""}>${label}</option>`).join("")}</select></div>
    ${bulkReturn}
    <div class="rental-request-list">${visibleGroups.length ? visibleGroups.map(renderRequestCard).join("") : `<p class="rental-empty">${rentalsViewTab === "active" ? "표시할 진행 중 대여가 없습니다." : "지난 대여 내역이 없습니다."}</p>`}</div>`;
  elements.rentalList.querySelectorAll("[data-rental-group]").forEach((group) => group.addEventListener("toggle", () => rentalGroupExpansion.set(group.dataset.rentalGroup, group.open)));
  elements.rentalList.querySelectorAll("[data-rentals-tab]").forEach((button) => button.addEventListener("click", () => {
    rentalsViewTab = button.dataset.rentalsTab;
    rentalsStatusFilter = "all";
    renderRentals();
    if (document.querySelector("#rentalsDialog")?.open) copySectionIntoModal("#my-rentals", document.querySelector("#rentalsDialogBody"));
  }));
  elements.rentalList.querySelector("[data-rental-status-filter]")?.addEventListener("change", (event) => {
    rentalsStatusFilter = event.currentTarget.value;
    renderRentals();
    if (document.querySelector("#rentalsDialog")?.open) copySectionIntoModal("#my-rentals", document.querySelector("#rentalsDialogBody"));
  });
  elements.rentalList.querySelectorAll("[data-rental-quick-filter]").forEach((button) => button.addEventListener("click", () => {
    rentalsViewTab = button.dataset.rentalQuickFilter === "returned" ? "past" : "active";
    rentalsStatusFilter = button.dataset.rentalQuickFilter;
    renderRentals();
    if (document.querySelector("#rentalsDialog")?.open) copySectionIntoModal("#my-rentals", document.querySelector("#rentalsDialogBody"));
  }));
  elements.rentalList.querySelectorAll("[data-extension-rental]").forEach((button) => button.addEventListener("click", () => openExtensionDialog(button.dataset.extensionRental)));
  elements.rentalList.querySelectorAll("[data-pickup-info]").forEach((button) => button.addEventListener("click", () => showToast(`학생증을 지참하고 ${button.dataset.pickupInfo}에서 수령해주세요.`, { centered: true })));
  elements.rentalList.querySelectorAll("[data-return-one]").forEach((button) => button.addEventListener("click", () => openReturnWorkspace(profile, [button.dataset.returnOne])));
  elements.rentalList.querySelector("[data-return-bulk]")?.addEventListener("click", () => openReturnWorkspace(profile, activeGroups.flatMap((group) => group.items).filter((rental) => rental.status === "renting").map((rental) => rental.equipmentId)));
  elements.rentalList.querySelectorAll("[data-print-rental]").forEach((button) => button.addEventListener("click", () => printRental(button.dataset.printRental)));
  elements.rentalList.querySelectorAll("[data-cancel-request]").forEach((button) => button.addEventListener("click", () => cancelRentalGroup(button.dataset.cancelRequest)));
}

function updateRentalsView(tab, filter) {
  if (tab) rentalsViewTab = tab;
  if (filter !== undefined) rentalsStatusFilter = filter;
  renderRentals();
  if (document.querySelector("#rentalsDialog")?.open) copySectionIntoModal("#my-rentals", document.querySelector("#rentalsDialogBody"));
}

function updateBasketCount() {
  elements.basketCount.textContent = state.cart.length;
  elements.basketCount.setAttribute("aria-label", `${state.cart.length}개`);
  const pickerCount = document.querySelector("#pickerCartCount");
  if (pickerCount) pickerCount.textContent = `${state.cart.length}개`;
}

function printRental(id) {
  const rental = state.applications.find((entry) => entry.id === id);
  if (!rental) return;
  const popup = window.open("", "_blank", "width=720,height=760");
  if (!popup) { showToast("브라우저에서 팝업을 허용해주세요."); return; }
  popup.document.write(`<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>대여 내역</title><style>body{font-family:Arial,sans-serif;padding:36px;color:#123}h1{color:#00462A;font-size:24px}p{line-height:1.8;border-bottom:1px solid #ddd;padding:10px 0}small{color:#667}</style></head><body><h1>이화여자대학교 조형예술대학 장비대여</h1><p><strong>대여자</strong><br>${escapeHtml(rental.requesterName || "")} · ${escapeHtml(rental.studentNumber || "")}<br><small>${escapeHtml(rental.requesterEmail || "")}</small></p><p><strong>장비</strong><br>${escapeHtml(rental.name)}<br><small>${escapeHtml(rental.assetNo || "")}</small></p><p><strong>대여 기간</strong><br>${formatDate(rental.startDate)} – ${formatDate(rental.endDate)}</p><p><strong>이용 목적</strong><br>${escapeHtml(rental.purpose || "")}</p><p><strong>상태</strong><br>${escapeHtml(statusLabels[rental.status] || rental.status)}</p><script>window.onload=()=>window.print();</script></body></html>`);
  popup.document.close();
}

function openDialog(dialog) {
  if (!dialog.open) dialog.showModal();
  syncModalScroll();
}

function copySectionIntoModal(sectionSelector, target) {
  const section = document.querySelector(sectionSelector);
  if (!section || !target) return;
  const clone = section.cloneNode(true);
  clone.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
  clone.removeAttribute("id");
  const scrollTop = target.scrollTop;
  target.replaceChildren(clone);
  target.scrollTop = scrollTop;
}

function startStudentRentalRefresh(profile) {
  if (!profile) return;
  window.clearInterval(studentRentalSyncTimer);
  let syncing = false;
  const sync = async () => {
    if (syncing || !document.querySelector("#rentalsDialog")?.open || document.hidden) return;
    const current = readStudentProfile();
    if (!current || current.email !== profile.email || current.studentNumber !== profile.studentNumber) return;
    syncing = true;
    try {
      if (await refreshStudentRentalApplications(profile)) {
        renderRentals();
        copySectionIntoModal("#my-rentals", document.querySelector("#rentalsDialogBody"));
      }
    } catch (_) { /* Keep the last displayed rental status during brief network errors. */ }
    finally { syncing = false; }
  };
  void sync();
  studentRentalSyncTimer = window.setInterval(sync, 2000);
}

function openNavigationModal(name) {
  if (name === "equipment") {
    openEquipmentPicker();
    return;
  }
  if (name === "guide") {
    copySectionIntoModal("#guide", document.querySelector("#guideDialogBody"));
    openDialog(document.querySelector("#guideDialog"));
    return;
  }
  if (name === "rentals") {
    renderRentals();
    copySectionIntoModal("#my-rentals", document.querySelector("#rentalsDialogBody"));
    openDialog(document.querySelector("#rentalsDialog"));
    const profile = readStudentProfile();
    if (profile) {
      void refreshStudentRentalApplications(profile).then((changed) => {
        if (!changed) return;
        renderRentals();
        copySectionIntoModal("#my-rentals", document.querySelector("#rentalsDialogBody"));
      });
      startStudentRentalRefresh(profile);
    }
  }
}

async function restoreStudentAuthSession() {
  const adapter = window.BorrowbomSupabase;
  if (!adapter?.isReady()) return;
  try {
    const { data, error } = await adapter.client.auth.getSession();
    const user = data?.session?.user;
    if (!error && user && recoveryLinkPending) {
      recoveryLinkPending = false;
      authMode = "recovery";
      openStudentCheck("basket");
      document.querySelector("#authError").textContent = "";
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
      return;
    }
    if (error || !user || user.app_metadata?.role === "admin") return;
    const studentNumber = String(user.app_metadata?.student_number || user.user_metadata?.student_number || "").trim().toUpperCase();
    const email = String(user.email || "").trim().toLowerCase();
    if (!studentNumber || !/@(ewhain\.net|ewha\.ac\.kr)$/.test(email)) return;
    const profile = { name: user.app_metadata?.full_name || user.user_metadata?.full_name || user.user_metadata?.name || "학생", studentNumber, email, userId: user.id };
    writeStorage(studentProfileKey, profile);
    await refreshStudentRentalApplications(profile);
    renderRentals();
  } catch (_) { /* Keep the last local view if session restoration is offline. */ }
}

function setupPasswordRecoveryListener(adapter) {
  if (authRecoverySubscription || !adapter?.isReady()) return;
  const { data } = adapter.client.auth.onAuthStateChange((event) => {
    if (event !== "PASSWORD_RECOVERY" || authMode === "recovery") return;
    window.setTimeout(() => {
      if (new URLSearchParams(window.location.search).has("admin")) return;
      authMode = "recovery";
      openStudentCheck("basket");
      const form = document.querySelector("#authForm");
      form.elements.password.value = "";
      form.elements.passwordConfirm.value = "";
      document.querySelector("#authError").textContent = "";
    }, 0);
  });
  authRecoverySubscription = data?.subscription || null;
}

async function openWishDialog() {
  const dialog = document.querySelector("#wishDialog");
  const profile = readStudentProfile();
  document.querySelector("#wishLoginHint").textContent = profile ? `${profile.name}님, 필요한 장비를 알려주세요.` : "신청하려면 로그인이 필요합니다.";
  document.querySelector("#wishSubmit").textContent = profile ? "희망 장비 신청하기" : "로그인하고 신청";
  document.querySelector("#wishError").textContent = "";
  openDialog(dialog);
  const list = document.querySelector("#wishList");
  list.innerHTML = '<p class="rental-empty">신청 목록을 불러오는 중입니다.</p>';
  try {
    await equipmentInitialization;
    const adapter = window.BorrowbomSupabase;
    if (!adapter?.isReady()) throw new Error("not_ready");
    const result = await adapter.listEquipmentWishes();
    if (result.error) throw result.error;
    list.innerHTML = result.data?.length ? result.data.map((wish) => `<article class="wish-row"><strong>${escapeHtml(wish.equipment_name)}</strong><small>${escapeHtml(wish.category)}</small><span>${new Date(wish.created_at).toLocaleDateString("ko-KR")}</span></article>`).join("") : '<p class="rental-empty">아직 신청된 장비가 없습니다. 첫 제안을 남겨주세요.</p>';
  } catch (_) { list.innerHTML = '<p class="rental-empty">목록을 불러오지 못했습니다. 잠시 후 다시 열어주세요.</p>'; }
}

async function submitEquipmentWish(event) {
  event.preventDefault();
  if (!readStudentProfile()) { closeDialog(document.querySelector("#wishDialog")); authMode = "login"; openStudentCheck("wish"); return; }
  const form = event.currentTarget;
  const error = document.querySelector("#wishError");
  const equipmentName = form.elements.equipmentName.value.trim();
  const reason = form.elements.reason.value.trim();
  const referenceUrl = form.elements.referenceUrl.value.trim();
  if (!equipmentName || !reason) { error.textContent = "장비명과 필요한 이유를 입력해주세요."; return; }
  if (referenceUrl && !/^https?:\/\//i.test(referenceUrl)) { error.textContent = "참고 링크는 http:// 또는 https://로 시작해야 합니다."; return; }
  const submit = document.querySelector("#wishSubmit");
  submit.disabled = true; submit.textContent = "신청 중…";
  try {
    await equipmentInitialization;
    const adapter = window.BorrowbomSupabase;
    if (!adapter?.isReady()) throw new Error("not_ready");
    const result = await adapter.createEquipmentWish({ equipmentName, category: form.elements.category.value, reason, referenceUrl });
    if (result.error) throw result.error;
    form.reset(); await openWishDialog(); showToast("희망 장비 신청이 접수되었습니다.");
  } catch (_) { error.textContent = "신청을 저장하지 못했습니다. 입력 내용은 유지됩니다. 잠시 후 다시 시도해주세요."; }
  finally { submit.disabled = false; submit.textContent = readStudentProfile() ? "희망 장비 신청하기" : "로그인하고 신청"; }
}

function closeDialog(dialog) {
  if (dialog.open) dialog.close();
  syncModalScroll();
}

function openRentalConfirmation() {
  if (elements.basketDialog.open) elements.basketDialog.close();
  if (!elements.rentalConfirmDialog.open) elements.rentalConfirmDialog.showModal();
  syncModalScroll();
}

function returnToBasketFromConfirmation() {
  if (elements.rentalConfirmDialog.open) elements.rentalConfirmDialog.close();
  if (pendingApplicationForm) delete pendingApplicationForm.dataset.confirmed;
  const confirmButton = document.querySelector("#confirmRentalButton");
  if (confirmButton) { confirmButton.disabled = false; confirmButton.removeAttribute("aria-busy"); confirmButton.textContent = "확인하고 신청하기"; }
  const confirmError = elements.rentalConfirmDialog?.querySelector("#confirmRentalError");
  if (confirmError) confirmError.textContent = "";
  if (!elements.basketDialog.open) elements.basketDialog.showModal();
  syncModalScroll();
}

function adjustBasketDialogForKeyboard() {
  const dialog = elements.basketDialog;
  const viewport = window.visualViewport;
  if (!dialog?.open || !viewport || !dialog.contains(document.activeElement) || !document.activeElement.matches("input, textarea, select")) {
    if (dialog) ["top", "left", "width", "height", "max-height", "margin", "transform"].forEach((property) => dialog.style.removeProperty(property));
    return;
  }
  if (viewport.height > window.innerHeight - 100) {
    ["top", "left", "width", "height", "max-height", "margin", "transform"].forEach((property) => dialog.style.removeProperty(property));
    return;
  }
  const height = Math.max(240, Math.floor(viewport.height - 16));
  dialog.style.top = `${Math.max(8, Math.floor(viewport.offsetTop + 8))}px`;
  dialog.style.left = "50%";
  dialog.style.width = "calc(100vw - 24px)";
  dialog.style.height = `${height}px`;
  dialog.style.maxHeight = `${height}px`;
  dialog.style.margin = "0";
  dialog.style.transform = "translateX(-50%)";
}

elements.basketDialog.addEventListener("focusin", (event) => {
  if (event.target.matches("input, textarea, select")) window.requestAnimationFrame(adjustBasketDialogForKeyboard);
});
elements.basketDialog.addEventListener("focusout", () => window.setTimeout(adjustBasketDialogForKeyboard, 80));
window.visualViewport?.addEventListener("resize", adjustBasketDialogForKeyboard);
window.visualViewport?.addEventListener("scroll", adjustBasketDialogForKeyboard);

let lockedModalScrollY = 0;
function syncModalScroll() {
  const hasOpenDialog = Boolean(document.querySelector("dialog[open]"));
  if (hasOpenDialog && !document.body.classList.contains("modal-open")) {
    lockedModalScrollY = window.scrollY;
    document.body.style.position = "fixed";
    document.body.style.top = `-${lockedModalScrollY}px`;
    document.body.style.left = "0";
    document.body.style.width = "100%";
    document.body.classList.add("modal-open");
    document.documentElement.classList.add("modal-open");
  } else if (!hasOpenDialog && document.body.classList.contains("modal-open")) {
    document.body.classList.remove("modal-open");
    document.documentElement.classList.remove("modal-open");
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.width = "";
    window.scrollTo(0, lockedModalScrollY);
  }
}

elements.filters.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  state.category = button.dataset.category;
  renderFilters();
  renderEquipment();
});

elements.grid.addEventListener("click", (event) => {
  const review = event.target.closest("[data-review-item]");
  if (review) { event.preventDefault(); event.stopPropagation(); openReviewsForItem(review.dataset.reviewItem); return; }
  const button = event.target.closest("[data-detail-id]");
  const rentButton = event.target.closest("[data-rent-id]");
  if (rentButton) { if (!rentButton.disabled) openDetail(rentButton.dataset.rentId); return; }
  if (button) openDetail(button.dataset.detailId);
});
elements.grid.addEventListener("keydown", (event) => {
  const card = event.target.closest(".equipment-card[data-detail-id]");
  if (card && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); openDetail(card.dataset.detailId); }
});

elements.search.addEventListener("input", (event) => { state.query = event.target.value; renderEquipment(); });
elements.preferredDate.min = toLocalIso(new Date());
elements.preferredDate.value = state.preferredDate;
elements.preferredDate.addEventListener("change", (event) => { state.preferredDate = event.target.value; renderEquipment(); });
document.querySelectorAll("[data-equipment-view]").forEach((button) => button.addEventListener("click", () => { state.equipmentView = button.dataset.equipmentView; localStorage.setItem(equipmentViewKey, state.equipmentView); renderEquipment(); }));
document.querySelector("#resetFilters").addEventListener("click", () => {
  state.category = "전체"; state.query = ""; state.preferredDate = "";
  elements.search.value = ""; elements.preferredDate.value = "";
  renderFilters(); renderEquipment(); elements.search.focus();
});

document.querySelector("#basketButton").addEventListener("click", () => {
  if (!readStudentProfile()) { openStudentCheck("basket"); return; }
  renderBasket(); openDialog(elements.basketDialog);
});
document.querySelector("#rentButton").addEventListener("click", () => { if (readStudentProfile()) openEquipmentPicker(); else openStudentCheck("equipment"); });
document.querySelector("#heroReturnButton").addEventListener("click", () => { const profile = readStudentProfile(); if (profile) openReturnWorkspace(profile); else openStudentCheck("return"); });
elements.detailDialog.addEventListener("click", (event) => { if (event.target.closest(".close-detail")) closeDetailAndReturn(); });
elements.detailDialog.addEventListener("close", () => { elements.detailHeader.hidden = true; });
elements.detailDialog.addEventListener("cancel", (event) => { if (detailReturnTarget) { event.preventDefault(); closeDetailAndReturn(); } });
elements.equipmentPickerDialog?.addEventListener("click", (event) => {
  if (event.target.closest(".close-equipment-picker")) closeDialog(elements.equipmentPickerDialog);
  const review = event.target.closest("[data-review-item]");
  if (review) { event.preventDefault(); event.stopPropagation(); openDetailFromPicker(review.dataset.reviewItem); window.requestAnimationFrame(() => { const reviews = elements.detailContent.querySelector(".equipment-reviews"); if (reviews) { const top = elements.detailContent.getBoundingClientRect().top; elements.detailContent.scrollTop += reviews.getBoundingClientRect().top - top; } }); return; }
  const rent = event.target.closest("[data-picker-rent]");
  if (rent) openDetailFromPicker(rent.dataset.pickerRent);
  const card = event.target.closest("[data-picker-detail]");
  if (card && !rent) openDetailFromPicker(card.dataset.pickerDetail);
});
elements.equipmentPickerSearch?.addEventListener("input", renderEquipmentPicker);
elements.equipmentPickerCategories?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-picker-category]");
  if (!button) return;
  elements.equipmentPickerCategories.dataset.category = button.dataset.pickerCategory;
  elements.equipmentPickerCategories.querySelectorAll("[data-picker-category]").forEach((item) => { const active = item === button; item.classList.toggle("active", active); item.setAttribute("aria-pressed", String(active)); });
  renderEquipmentPicker();
});
elements.basketDialog.addEventListener("click", (event) => {
  if (event.target.closest(".close-dialog")) closeDialog(elements.basketDialog);
  const remove = event.target.closest("[data-remove-id]");
  const editDates = event.target.closest("[data-edit-dates]");
  if (editDates) { openDetailFromBasket(editDates.dataset.editDates); return; }
  if (remove) {
    state.cart = state.cart.filter((entry) => entry.equipmentId !== remove.dataset.removeId);
    writeStorage(storageKeys.cart, state.cart); updateBasketCount(); renderBasket(); showToast("바구니에서 장비를 삭제했어요.", { centered: true });
  }
  if (event.target.closest(".browse-equipment")) { closeDialog(elements.basketDialog); if (readStudentProfile()) openEquipmentPicker(); else openStudentCheck("equipment"); }
});
elements.returnDialog.addEventListener("click", (event) => { if (event.target.closest(".close-return")) closeDialog(elements.returnDialog); });
elements.authDialog.addEventListener("click", (event) => { if (event.target.closest(".close-auth")) closeDialog(elements.authDialog); });
elements.operatorDialog.addEventListener("click", (event) => { if (event.target.closest(".close-operator")) closeDialog(elements.operatorDialog); });
document.querySelector("#authForm").addEventListener("submit", submitStudentCheck);
document.querySelector("#authModeToggle")?.addEventListener("click", () => {
  authMode = authMode === "login" ? "signup" : "login";
  openStudentCheck(document.querySelector("#authDialog")?.dataset.next || "basket");
});
document.querySelectorAll("[data-auth-mode]").forEach((button) => button.addEventListener("click", () => {
  authMode = button.dataset.authMode === "reset" ? "reset" : "resend";
  openStudentCheck(document.querySelector("#authDialog")?.dataset.next || "basket");
}));
document.querySelectorAll("#rentalConfirmDialog .close-confirm").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    returnToBasketFromConfirmation();
  });
});
document.querySelector("#confirmRentalButton")?.addEventListener("click", async (event) => {
  event.preventDefault();
  const confirmButton = event.currentTarget;
  if (confirmButton.disabled) return;
  const form = pendingApplicationForm;
  if (!form) {
    returnToBasketFromConfirmation();
    showToast("신청 정보를 다시 확인해주세요.", { centered: true });
    return;
  }
  form.dataset.confirmed = "true";
  confirmButton.disabled = true;
  confirmButton.setAttribute("aria-busy", "true");
  confirmButton.textContent = "신청 중…";
  await submitApplication({ preventDefault() {}, currentTarget: form });
  if (elements.rentalConfirmDialog.open && confirmButton.isConnected) {
    confirmButton.disabled = false;
    confirmButton.removeAttribute("aria-busy");
    if (confirmButton.textContent === "신청 중…") confirmButton.textContent = "확인하고 신청하기";
  }
});
elements.rentalConfirmDialog?.addEventListener("cancel", (event) => { event.preventDefault(); returnToBasketFromConfirmation(); });
document.querySelector("#extensionForm")?.addEventListener("submit", submitExtensionRequest);
elements.extensionDialog?.addEventListener("click", (event) => { if (event.target.closest(".close-extension")) { pendingExtensionRental = null; closeDialog(elements.extensionDialog); } });
document.querySelector("#qrButton").addEventListener("click", () => { qrAutoAdd = false; elements.qrDialog.dataset.returnPicker = "false"; openQrDialog(); });
document.querySelector("#pickerQrButton").addEventListener("click", () => { closeDialog(elements.equipmentPickerDialog); qrAutoAdd = true; elements.qrDialog.dataset.returnPicker = "true"; document.querySelector(".qr-intro").textContent = "QR을 스캔하거나 사진을 올리면 장비가 대여 바구니에 바로 담깁니다. 일정은 바구니에서 변경할 수 있어요."; openQrDialog(); });
document.querySelector("#pickerCartButton").addEventListener("click", () => { closeDialog(elements.equipmentPickerDialog); renderBasket(); openDialog(elements.basketDialog); });
document.querySelector("#qrPhotoInput").addEventListener("change", scanQrPhoto);
document.querySelectorAll("[data-open-wish]").forEach((button) => button.addEventListener("click", openWishDialog));
document.querySelectorAll("[data-nav-modal]").forEach((button) => button.addEventListener("click", () => openNavigationModal(button.dataset.navModal)));
document.querySelectorAll("[data-close-nav]").forEach((button) => button.addEventListener("click", () => closeDialog(button.closest("dialog"))));
document.querySelector("#rentalsDialog")?.addEventListener("close", () => window.clearInterval(studentRentalSyncTimer));
document.querySelector("#rentalsDialogBody")?.addEventListener("click", async (event) => {
  const tab = event.target.closest("[data-rentals-tab]");
  const quickFilter = event.target.closest("[data-rental-quick-filter]");
  const returnOne = event.target.closest("[data-return-one]");
  const returnBulk = event.target.closest("[data-return-bulk]");
  const pickup = event.target.closest("[data-pickup-info]");
  const extension = event.target.closest("[data-extension-rental]");
  const print = event.target.closest("[data-print-rental]");
  const cancel = event.target.closest("[data-cancel-request]");
  if (tab) { updateRentalsView(tab.dataset.rentalsTab, "all"); return; }
  if (quickFilter) { updateRentalsView(quickFilter.dataset.rentalQuickFilter === "returned" ? "past" : "active", quickFilter.dataset.rentalQuickFilter); return; }
  if (returnOne) { const profile = readStudentProfile(); if (profile) openReturnWorkspace(profile, [returnOne.dataset.returnOne]); return; }
  if (returnBulk) { const profile = readStudentProfile(); if (profile) openReturnWorkspace(profile, state.applications.filter((rental) => (rental.requestType || "대여") === "대여" && rental.status === "renting").map((rental) => rental.equipmentId)); return; }
  if (pickup) { showToast(`학생증을 지참하고 ${pickup.dataset.pickupInfo}에서 수령해주세요.`, { centered: true }); return; }
  if (extension) { openExtensionDialog(extension.dataset.extensionRental); return; }
  if (print) { printRental(print.dataset.printRental); return; }
  if (cancel) { await cancelRentalGroup(cancel.dataset.cancelRequest); return; }
});
document.querySelector("#rentalsDialogBody")?.addEventListener("change", (event) => {
  if (event.target.matches("[data-rental-status-filter]")) updateRentalsView(null, event.target.value);
});
document.querySelector("[data-close-wish]").addEventListener("click", () => closeDialog(document.querySelector("#wishDialog")));
document.querySelector("#wishForm").addEventListener("submit", submitEquipmentWish);
document.querySelector("#wishSubmit").addEventListener("click", (event) => { if (!readStudentProfile()) { event.preventDefault(); closeDialog(document.querySelector("#wishDialog")); authMode = "login"; openStudentCheck("wish"); } });
document.querySelector("#mobileRentButton").addEventListener("click", () => { if (readStudentProfile()) openEquipmentPicker(); else openStudentCheck("equipment"); });
document.querySelector("#mobileReturnButton").addEventListener("click", () => { const profile = readStudentProfile(); if (profile) openReturnWorkspace(profile); else openStudentCheck("return"); });
document.querySelector("#qrManualButton").addEventListener("click", async () => { await equipmentInitialization; await renderQrResult(findEquipmentByCode(elements.qrManualCode.value)); });
elements.qrDialog.addEventListener("click", (event) => { if (event.target.closest(".close-qr")) closeDialog(elements.qrDialog); });
elements.qrDialog.addEventListener("close", () => { qrReturning = false; if (qrScanner?.isScanning) { try { qrScanner.stop().catch(() => {}); } catch (_) {} } qrScanner = null; });

[elements.detailDialog, elements.equipmentPickerDialog, elements.basketDialog, elements.returnDialog, elements.authDialog, elements.operatorDialog, elements.qrDialog, elements.rentalConfirmDialog, elements.pickupConfirmDialog, elements.extensionDialog, document.querySelector("#wishDialog"), document.querySelector("#guideDialog"), document.querySelector("#rentalsDialog")].filter(Boolean).forEach((dialog) => {
  dialog.addEventListener("close", syncModalScroll);
  dialog.addEventListener("click", (event) => {
    if (dialog === elements.rentalConfirmDialog) return;
    const rect = dialog.getBoundingClientRect();
    const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
    if (outside) {
      if (dialog === elements.detailDialog) closeDetailAndReturn();
      else closeDialog(dialog);
    }
  });
});

applyLanguage();
removeEnglishSectionKickers(document);
renderRentals();
updateBasketCount();
equipmentInitialization = initializeSupabaseEquipment();
void equipmentInitialization.then(restoreStudentAuthSession);
let headerCompactFrame = 0;
window.addEventListener("scroll", () => {
  if (headerCompactFrame) return;
  headerCompactFrame = window.requestAnimationFrame(() => {
    document.querySelector(".site-header")?.classList.toggle("is-compact", window.scrollY > 36);
    headerCompactFrame = 0;
  });
}, { passive: true });
if (new URLSearchParams(window.location.search).has("admin")) {
  document.documentElement.classList.add("standalone-admin");
  void bootstrapAdminPage();
}
const initialQrCode = new URLSearchParams(window.location.hash.replace(/^#/, "")).get("qr");
if (initialQrCode) {
  equipmentInitialization.then(() => { qrAutoAdd = true; qrHandled = false; renderQrResult(findEquipmentByCode(initialQrCode)); });
}


function syncMobileStickyActions() {
  const sticky = document.querySelector(".mobile-sticky-actions");
  const rent = document.querySelector("#rentButton");
  const returnButton = document.querySelector("#heroReturnButton");
  if (!sticky || !rent || !returnButton) return;
  const mobile = window.matchMedia("(max-width: 620px)").matches;
  const visible = [rent, returnButton].some((button) => { const rect = button.getBoundingClientRect(); return rect.bottom > 0 && rect.top < window.innerHeight; });
  sticky.hidden = !mobile || visible;
}
window.addEventListener("scroll", syncMobileStickyActions, { passive: true });
window.addEventListener("resize", syncMobileStickyActions, { passive: true });
if ("IntersectionObserver" in window) {
  const heroActionObserver = new IntersectionObserver(syncMobileStickyActions, { threshold: 0.01 });
  [document.querySelector("#rentButton"), document.querySelector("#heroReturnButton")].filter(Boolean).forEach((button) => heroActionObserver.observe(button));
}
requestAnimationFrame(syncMobileStickyActions);
