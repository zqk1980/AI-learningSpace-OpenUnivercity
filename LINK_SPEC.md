# 跳转路径占位规范

本项目所有“进入平台/查看详情/查看明细”等按钮使用统一占位路径，便于后续替换为真实系统地址。

## 1. 统一参数
- task_id: 任务唯一标识 (如 TASK-0001)
- course_id: 课程唯一标识 (如 COURSE-EDU-001)
- exam_id: 考试唯一标识 (如 EXAM-EDU-001)
- lab_id: 实训平台唯一标识 (如 LAB-FIN-001)
- assignment_id: 作业唯一标识 (如 ASSIGN-EDU-001)
- user_id: 用户唯一标识 (可选)

## 2. 学生端跳转
- 课程学习平台: `/go/lms?course_id={course_id}&task_id={task_id}`
- 实训平台: `/go/lab?lab_id={lab_id}&task_id={task_id}`
- 考试/测评平台: `/go/exam?exam_id={exam_id}&task_id={task_id}`
- 作业平台: `/go/assignment?assignment_id={assignment_id}&task_id={task_id}`
- 资源详情: `/go/resource?resource_id={resource_id}&task_id={task_id}`
- 任务详情页: `task-detail-student.html?task_id={task_id}`

## 3. 教师端跳转
- 计划审批: `/teacher/plan/approve?task_id={task_id}`
- 评价审核: `/teacher/review?task_id={task_id}`
- 题库审核: `/teacher/question/review?task_id={task_id}`
- 风险干预: `/teacher/intervention?task_id={task_id}`
- 学伴配置: `/teacher/companion/config?task_id={task_id}`
- 任务详情页: `task-detail-teacher.html?task_id={task_id}`

## 4. 管理端跳转
- 资源配置: `/admin/resource/config?task_id={task_id}`
- 报表生成: `/admin/report/generate?task_id={task_id}`
- 规则配置: `/admin/policy/config?task_id={task_id}`
- 学伴治理: `/admin/companion/manage?task_id={task_id}`
- 任务详情页: `task-detail-admin.html?task_id={task_id}`

## 5. 校务模块跳转
### 5.1 学生端
- 学籍信息: `/student/school/profile?task_id={task_id}&user_id={user_id}`
- 缴费账单: `/student/school/payment?task_id={task_id}&bill_id={bill_id}`
- 证书进度: `/student/school/certificate?task_id={task_id}&cert_id={cert_id}`

### 5.2 教师端
- 学籍异动审核: `/teacher/school/audit?task_id={task_id}&change_id={change_id}`
- 证书初审: `/teacher/school/cert/review?task_id={task_id}&cert_id={cert_id}`

### 5.3 管理端
- 学籍规则配置: `/admin/school/config?task_id={task_id}`
- 费用规则配置: `/admin/payment/config?task_id={task_id}`
- 证书模板管理: `/admin/cert/config?task_id={task_id}`
- 组织权限管理: `/admin/permission?task_id={task_id}`

## 6. 校务消息模板参数
- message_type: `school_status` / `payment_due` / `cert_progress`
- priority: `high` / `mid` / `low`
- trigger_source: `ai_companion` / `school_system`
- deeplink: 跳转路径 (遵循本规范)
