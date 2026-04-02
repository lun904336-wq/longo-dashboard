'use client';
import { useState } from "react";

const FONT = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');
`;

const STYLES = `
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: 'DM Sans', sans-serif; background: #0a0c0f; color: #e8eaf0; }

::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: #111418; }
::-webkit-scrollbar-thumb { background: #2a2e38; border-radius: 2px; }

.app { display: flex; height: 100vh; overflow: hidden; background: #0a0c0f; }

.sidebar {
  width: 220px; min-width: 220px;
  background: #0d1017;
  border-right: 1px solid #1c2030;
  display: flex; flex-direction: column;
  padding: 0;
  position: relative;
  overflow: hidden;
}
.sidebar::before {
  content: '';
  position: absolute; top: -80px; left: -60px;
  width: 200px; height: 200px;
  background: radial-gradient(circle, rgba(255,160,30,0.07) 0%, transparent 70%);
  pointer-events: none;
}
.sidebar-logo { padding: 22px 20px 18px; border-bottom: 1px solid #1c2030; }
.sidebar-logo .logo-mark { display: flex; align-items: center; gap: 10px; }
.logo-icon {
  width: 32px; height: 32px;
  background: linear-gradient(135deg, #ff9500, #ff5e00);
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  font-size: 16px; font-weight: 800; color: white;
  font-family: 'Syne', sans-serif;
  box-shadow: 0 4px 12px rgba(255,120,0,0.3);
}
.logo-text { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 14px; color: #f0f2f7; letter-spacing: -0.3px; line-height: 1.2; }
.logo-text span { display: block; font-size: 10px; font-weight: 400; color: #4a5068; letter-spacing: 0.5px; text-transform: uppercase; }

.sidebar-nav { padding: 16px 12px; flex: 1; }
.nav-section-label { font-size: 9px; font-weight: 600; letter-spacing: 1.5px; color: #3a4058; text-transform: uppercase; padding: 0 8px; margin-bottom: 6px; margin-top: 16px; }
.nav-item { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 8px; font-size: 13px; font-weight: 500; color: #5a607a; cursor: pointer; transition: all 0.15s; margin-bottom: 2px; }
.nav-item:hover { background: #141824; color: #9aa0b8; }
.nav-item.active { background: rgba(255,149,0,0.1); color: #ff9500; }
.nav-item .nav-icon { width: 16px; text-align: center; font-size: 14px; }
.nav-badge { margin-left: auto; background: #ff3b30; color: white; font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 10px; }

.sidebar-footer { padding: 16px 12px; border-top: 1px solid #1c2030; }
.user-card { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 8px; cursor: pointer; }
.user-avatar { width: 30px; height: 30px; border-radius: 50%; background: linear-gradient(135deg, #ff9500, #c45500); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: white; }
.user-info .name { font-size: 12px; font-weight: 600; color: #c0c4d8; }
.user-info .role { font-size: 10px; color: #3a4058; }

.main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }

.topbar { height: 58px; min-height: 58px; background: #0d1017; border-bottom: 1px solid #1c2030; display: flex; align-items: center; padding: 0 24px; gap: 16px; }
.topbar-title { font-family: 'Syne', sans-serif; font-size: 18px; font-weight: 700; color: #e8eaf0; flex: 1; }
.topbar-title span { color: #ff9500; }
.topbar-actions { display: flex; gap: 8px; align-items: center; }
.btn { padding: 7px 14px; border-radius: 8px; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.15s; border: none; font-family: 'DM Sans', sans-serif; }
.btn-primary { background: linear-gradient(135deg, #ff9500, #e07000); color: white; box-shadow: 0 2px 8px rgba(255,149,0,0.25); }
.btn-primary:hover { box-shadow: 0 4px 16px rgba(255,149,0,0.4); transform: translateY(-1px); }
.btn-ghost { background: transparent; color: #5a607a; border: 1px solid #1c2030; }
.btn-ghost:hover { background: #141824; color: #9aa0b8; }
.btn-sm { padding: 5px 10px; font-size: 11px; }

.search-bar { display: flex; align-items: center; gap: 8px; background: #141824; border: 1px solid #1c2030; border-radius: 8px; padding: 6px 12px; font-size: 12px; color: #5a607a; cursor: pointer; }
.search-bar span { color: #3a4058; }

.content { flex: 1; overflow-y: auto; padding: 24px; }

.stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; margin-bottom: 24px; }
.stat-card { background: #0d1017; border: 1px solid #1c2030; border-radius: 12px; padding: 16px 18px; position: relative; overflow: hidden; transition: border-color 0.2s; }
.stat-card:hover { border-color: #2a3048; }
.stat-card .accent-line { position: absolute; top: 0; left: 0; right: 0; height: 2px; }
.stat-label { font-size: 11px; color: #3a4058; font-weight: 500; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 8px; }
.stat-value { font-family: 'Syne', sans-serif; font-size: 22px; font-weight: 800; color: #e8eaf0; line-height: 1; }
.stat-sub { font-size: 11px; color: #4a5068; margin-top: 4px; }
.stat-change { font-size: 11px; margin-top: 6px; }
.stat-change.up { color: #30d158; }
.stat-change.down { color: #ff3b30; }

.section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
.section-title { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; color: #c0c4d8; }
.filter-tabs { display: flex; gap: 4px; }
.filter-tab { padding: 5px 12px; border-radius: 20px; font-size: 11px; font-weight: 600; cursor: pointer; transition: all 0.15s; color: #4a5068; background: transparent; border: 1px solid transparent; }
.filter-tab.active { background: rgba(255,149,0,0.12); color: #ff9500; border-color: rgba(255,149,0,0.2); }
.filter-tab:hover:not(.active) { background: #141824; color: #9aa0b8; }

.project-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }

.project-card { background: #0d1017; border: 1px solid #1c2030; border-radius: 14px; padding: 18px; cursor: pointer; transition: all 0.2s; position: relative; overflow: hidden; }
.project-card:hover { border-color: #2a3048; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.4); }
.project-card .card-glow { position: absolute; top: -30px; right: -30px; width: 100px; height: 100px; border-radius: 50%; opacity: 0.06; pointer-events: none; }

.card-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 12px; }
.brand-chip { display: flex; align-items: center; gap: 6px; }
.brand-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.brand-name { font-size: 11px; color: #4a5068; font-weight: 500; }
.status-badge { font-size: 10px; font-weight: 600; padding: 3px 8px; border-radius: 10px; letter-spacing: 0.3px; }
.status-active { background: rgba(48,209,88,0.12); color: #30d158; }
.status-prep { background: rgba(255,214,10,0.12); color: #ffd60a; }
.status-ended { background: rgba(90,96,122,0.15); color: #5a607a; }

.card-title { font-family: 'Syne', sans-serif; font-size: 14px; font-weight: 700; color: #e0e3ee; margin-bottom: 6px; line-height: 1.3; }
.card-dates { font-size: 11px; color: #3a4058; margin-bottom: 14px; }

.kpi-bar-wrap { margin-bottom: 12px; }
.kpi-bar-label { display: flex; justify-content: space-between; font-size: 11px; margin-bottom: 5px; }
.kpi-bar-label span:first-child { color: #4a5068; }
.kpi-bar-label span:last-child { font-weight: 700; }
.kpi-bar { height: 4px; background: #1c2030; border-radius: 2px; overflow: hidden; }
.kpi-fill { height: 100%; border-radius: 2px; transition: width 0.5s ease; }

.card-metrics { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.metric-box { background: #0a0c0f; border-radius: 8px; padding: 8px 10px; }
.metric-box .m-label { font-size: 10px; color: #3a4058; margin-bottom: 3px; }
.metric-box .m-val { font-size: 12px; font-weight: 700; color: #c0c4d8; }

.card-footer { display: flex; align-items: center; justify-content: space-between; margin-top: 12px; padding-top: 12px; border-top: 1px solid #1c2030; }
.avatar-stack { display: flex; }
.avatar-xs { width: 22px; height: 22px; border-radius: 50%; border: 2px solid #0d1017; margin-left: -6px; font-size: 9px; font-weight: 700; display: flex; align-items: center; justify-content: center; color: white; }
.avatar-xs:first-child { margin-left: 0; }
.alert-dot { display: flex; align-items: center; gap: 4px; font-size: 10px; }

.detail-view { flex: 1; overflow-y: auto; }
.detail-header { background: #0d1017; border-bottom: 1px solid #1c2030; padding: 20px 24px 0; }
.detail-back { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #4a5068; cursor: pointer; margin-bottom: 12px; transition: color 0.15s; }
.detail-back:hover { color: #ff9500; }
.detail-title-row { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; flex-wrap: wrap; }
.detail-brand-badge { display: flex; align-items: center; gap: 6px; background: #141824; border-radius: 20px; padding: 4px 10px; font-size: 11px; color: #5a607a; }
.detail-title { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; color: #e8eaf0; flex: 1; }
.detail-tabs { display: flex; gap: 0; overflow-x: auto; }
.detail-tab { padding: 10px 16px; font-size: 12px; font-weight: 600; color: #4a5068; cursor: pointer; border-bottom: 2px solid transparent; transition: all 0.15s; white-space: nowrap; }
.detail-tab:hover { color: #9aa0b8; }
.detail-tab.active { color: #ff9500; border-bottom-color: #ff9500; }

.detail-content { padding: 24px; }

.data-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; }
.data-grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 20px; }

.data-card { background: #0d1017; border: 1px solid #1c2030; border-radius: 12px; padding: 16px 18px; }
.data-card .dc-label { font-size: 10px; color: #3a4058; text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px; }
.data-card .dc-val { font-family: 'Syne', sans-serif; font-size: 20px; font-weight: 800; color: #e8eaf0; }
.data-card .dc-sub { font-size: 11px; margin-top: 4px; }
.dc-green { color: #30d158; }
.dc-red { color: #ff3b30; }
.dc-orange { color: #ff9500; }

.section-divider { font-family: 'Syne', sans-serif; font-size: 12px; font-weight: 700; color: #5a607a; text-transform: uppercase; letter-spacing: 1px; display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
.section-divider::after { content: ''; flex: 1; height: 1px; background: #1c2030; }

.platform-pills { display: flex; gap: 6px; margin-top: 8px; flex-wrap: wrap; }
.platform-pill { font-size: 10px; font-weight: 600; padding: 3px 8px; border-radius: 6px; background: #141824; color: #5a607a; border: 1px solid #1c2030; }
.platform-pill.meta { background: rgba(24,119,242,0.1); color: #1877f2; border-color: rgba(24,119,242,0.2); }
.platform-pill.google { background: rgba(66,133,244,0.1); color: #4285f4; border-color: rgba(66,133,244,0.2); }

.timeline { position: relative; padding-left: 24px; }
.timeline::before { content: ''; position: absolute; left: 7px; top: 8px; bottom: 8px; width: 2px; background: #1c2030; }
.tl-item { position: relative; margin-bottom: 20px; }
.tl-dot { position: absolute; left: -24px; top: 4px; width: 14px; height: 14px; border-radius: 50%; border: 2px solid #1c2030; background: #0a0c0f; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
.tl-dot.done { background: #30d158; border-color: #30d158; box-shadow: 0 0 8px rgba(48,209,88,0.4); }
.tl-dot.current { background: #ff9500; border-color: #ff9500; box-shadow: 0 0 8px rgba(255,149,0,0.5); animation: pulse 1.5s infinite; }
@keyframes pulse { 0%,100%{ box-shadow: 0 0 6px rgba(255,149,0,0.4); } 50%{ box-shadow: 0 0 14px rgba(255,149,0,0.7); } }
.tl-dot.done::after { content: '✓'; color: white; font-size: 7px; font-weight: 800; }
.tl-body { background: #0d1017; border: 1px solid #1c2030; border-radius: 10px; padding: 12px 14px; }
.tl-body.done { border-color: rgba(48,209,88,0.15); }
.tl-body.current { border-color: rgba(255,149,0,0.25); }
.tl-stage { font-size: 13px; font-weight: 600; color: #c0c4d8; margin-bottom: 3px; }
.tl-date { font-size: 11px; color: #3a4058; }

.chat-area { max-height: 380px; overflow-y: auto; margin-bottom: 16px; }
.chat-msg { display: flex; gap: 10px; margin-bottom: 14px; }
.msg-avatar { width: 28px; height: 28px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: white; }
.msg-header { display: flex; align-items: baseline; gap: 8px; margin-bottom: 4px; }
.msg-name { font-size: 12px; font-weight: 700; color: #c0c4d8; }
.msg-time { font-size: 10px; color: #3a4058; }
.msg-text { background: #141824; border: 1px solid #1c2030; border-radius: 0 10px 10px 10px; padding: 8px 12px; font-size: 12px; color: #9aa0b8; line-height: 1.5; }
.msg-attachment { display: inline-flex; align-items: center; gap: 6px; background: #0d1017; border: 1px solid #1c2030; border-radius: 8px; padding: 6px 10px; font-size: 11px; color: #5a607a; margin-top: 6px; }
.chat-input-row { display: flex; gap: 8px; align-items: center; background: #0d1017; border: 1px solid #1c2030; border-radius: 10px; padding: 8px 12px; }
.chat-input { flex: 1; background: transparent; border: none; outline: none; font-size: 12px; color: #9aa0b8; font-family: 'DM Sans', sans-serif; }
.chat-input::placeholder { color: #3a4058; }

.task-list { display: flex; flex-direction: column; gap: 8px; }
.task-item { display: flex; align-items: center; gap: 12px; background: #0d1017; border: 1px solid #1c2030; border-radius: 10px; padding: 10px 14px; transition: border-color 0.15s; }
.task-item:hover { border-color: #2a3048; }
.task-check { width: 16px; height: 16px; border-radius: 4px; border: 2px solid #2a3048; flex-shrink: 0; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.2s; }
.task-check.done { background: #30d158; border-color: #30d158; }
.task-check.done::after { content: '✓'; color: white; font-size: 9px; font-weight: 800; }
.task-text { flex: 1; font-size: 12px; color: #9aa0b8; }
.task-text.done-text { text-decoration: line-through; color: #3a4058; }
.task-assignee { width: 22px; height: 22px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: white; }
.task-due { font-size: 10px; color: #3a4058; white-space: nowrap; }
.task-status { font-size: 10px; font-weight: 600; padding: 2px 7px; border-radius: 6px; }
.ts-todo { background: rgba(90,96,122,0.15); color: #5a607a; }
.ts-doing { background: rgba(255,149,0,0.12); color: #ff9500; }
.ts-done { background: rgba(48,209,88,0.1); color: #30d158; }

.alert-list { display: flex; flex-direction: column; gap: 10px; }
.alert-item { display: flex; align-items: flex-start; gap: 12px; background: #0d1017; border: 1px solid; border-radius: 10px; padding: 12px 14px; }
.alert-item.warn { border-color: rgba(255,214,10,0.2); }
.alert-item.danger { border-color: rgba(255,59,48,0.2); }
.alert-item.info { border-color: rgba(10,132,255,0.2); }
.alert-icon { font-size: 18px; flex-shrink: 0; margin-top: 1px; }
.alert-content .a-title { font-size: 13px; font-weight: 600; color: #c0c4d8; margin-bottom: 3px; }
.alert-content .a-desc { font-size: 11px; color: #5a607a; line-height: 1.5; }
.alert-content .a-time { font-size: 10px; color: #3a4058; margin-top: 4px; }

@media (max-width: 900px) {
  .sidebar { width: 56px; min-width: 56px; }
  .logo-text, .nav-item span:not(.nav-icon), .user-info, .nav-section-label { display: none; }
  .project-grid { grid-template-columns: 1fr 1fr; }
  .stats-row { grid-template-columns: 1fr 1fr; }
  .data-grid-4 { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) {
  .project-grid { grid-template-columns: 1fr; }
  .data-grid-2 { grid-template-columns: 1fr; }
  .detail-title { font-size: 15px; }
}
`;

const PROJECTS = [
  {
    id: 1,
    name: "Giaretti 12L 全自動奶瓶清洗機",
    brand: "龍哥團保證",
    brandColor: "#ff9500",
    startDate: "2026-01-01",
    endDate: "2026-12-31",
    status: "active",
    kpi: 88,
    revenue: 2918437,
    profit: 875531,
    profitRate: 30,
    todayRevenue: 31847,
    orders: 4137,
    cvr: 4.5,
    adSpend: 357214,
    roas: 8.3,
    ctr: 3.4,
    platforms: ["meta", "google"],
    team: ["龍", "小", "行"],
    teamColors: ["#ff9500", "#5e5ce6", "#30d158"],
    alerts: 1,
    note: "現貨抵台 優先出貨",
    timeline: [
      { stage: "已談合作", date: "2025-11-20", status: "done" },
      { stage: "簽約完成", date: "2025-12-05", status: "done" },
      { stage: "素材製作中", date: "2025-12-20", status: "done" },
      { stage: "廣告上線", date: "2025-12-30", status: "done" },
      { stage: "團購開賣", date: "2026-01-01", status: "current" },
      { stage: "結案", date: "2026-12-31", status: "pending" },
    ],
    messages: [
      { name: "龍哥", color: "#ff9500", time: "今天 09:15", text: "奶瓶機這週ROI有點掉，素材跑太久了要換新的，主打現貨快速出貨這個點", attachment: null },
      { name: "小編", color: "#5e5ce6", time: "今天 10:30", text: "好，我來出兩組新素材，一組主打媽媽族群用品評，一組打懷孕媽媽預購", attachment: null },
      { name: "行銷", color: "#30d158", time: "今天 11:05", text: "新素材草稿出來了，幫我看一下", attachment: "Giaretti_素材_v6.mp4" },
    ],
    tasks: [
      { text: "製作奶瓶機新素材（媽媽開箱版）", assignee: "小", aColor: "#5e5ce6", due: "04/05", status: "doing", done: false },
      { text: "更新商品頁主圖（強調現貨）", assignee: "行", aColor: "#30d158", due: "04/05", status: "doing", done: false },
      { text: "調整 Meta 受眾（排除已購買）", assignee: "行", aColor: "#30d158", due: "04/04", status: "done", done: true },
      { text: "匯出本月銷售報表", assignee: "龍", aColor: "#ff9500", due: "04/07", status: "todo", done: false },
      { text: "確認下批現貨到台時間", assignee: "龍", aColor: "#ff9500", due: "04/06", status: "todo", done: false },
    ],
    alertsList: [
      { type: "warn", icon: "⚠️", title: "ROAS 略低於上週", desc: "本週 Meta 廣告 ROAS 降至 7.1，低於上週均值 8.3，素材可能疲乏，建議換新素材", time: "2小時前" },
    ],
  },
  {
    id: 2,
    name: "紫南宮 金雞發財寶座",
    brand: "龍哥嚴選",
    brandColor: "#ffd60a",
    startDate: "2026-03-01",
    endDate: "2026-05-31",
    status: "active",
    kpi: 65,
    revenue: 183642,
    profit: 55093,
    profitRate: 30,
    todayRevenue: 6847,
    orders: 314,
    cvr: 3.2,
    adSpend: 27836,
    roas: 6.4,
    ctr: 2.8,
    platforms: ["meta"],
    team: ["龍", "行"],
    teamColors: ["#ff9500", "#30d158"],
    alerts: 0,
    note: "限量贈 馬年錢母座",
    timeline: [
      { stage: "已談合作", date: "2026-02-10", status: "done" },
      { stage: "簽約完成", date: "2026-02-20", status: "done" },
      { stage: "素材製作中", date: "2026-02-26", status: "done" },
      { stage: "廣告上線", date: "2026-02-28", status: "done" },
      { stage: "團購開賣", date: "2026-03-01", status: "current" },
      { stage: "結案", date: "2026-05-31", status: "pending" },
    ],
    messages: [
      { name: "龍哥", color: "#ff9500", time: "昨天 14:00", text: "發財寶座這個賣得不錯，限量贈品快送完了，確認一下庫存", attachment: null },
      { name: "行銷", color: "#30d158", time: "昨天 14:40", text: "已確認，贈品還剩 80 組，建議下週截止贈送，製造緊迫感", attachment: null },
    ],
    tasks: [
      { text: "製作限量贈品倒數貼文", assignee: "行", aColor: "#30d158", due: "04/06", status: "todo", done: false },
      { text: "確認紫南宮庫存數量", assignee: "龍", aColor: "#ff9500", due: "04/05", status: "doing", done: false },
    ],
    alertsList: [],
  },
  {
    id: 3,
    name: "玩具自由配 🧸 x 兒童節送禮首選",
    brand: "龍哥嚴選",
    brandColor: "#ff375f",
    startDate: "2026-03-26",
    endDate: "2026-04-03",
    status: "active",
    kpi: 74,
    revenue: 147293,
    profit: 44188,
    profitRate: 30,
    todayRevenue: 18647,
    orders: 418,
    cvr: 3.8,
    adSpend: 21743,
    roas: 6.5,
    ctr: 3.1,
    platforms: ["meta"],
    team: ["小", "行"],
    teamColors: ["#5e5ce6", "#30d158"],
    alerts: 1,
    note: "🔥 熱門款為限量，先選先贏",
    timeline: [
      { stage: "已談合作", date: "2026-03-10", status: "done" },
      { stage: "簽約完成", date: "2026-03-18", status: "done" },
      { stage: "素材製作中", date: "2026-03-23", status: "done" },
      { stage: "廣告上線", date: "2026-03-25", status: "done" },
      { stage: "團購開賣", date: "2026-03-26", status: "current" },
      { stage: "結案", date: "2026-04-03", status: "pending" },
    ],
    messages: [
      { name: "行銷", color: "#30d158", time: "今天 08:00", text: "兒童節這波今天是最後幾天，要加強推播，有幾款快賣完了", attachment: null },
      { name: "小編", color: "#5e5ce6", time: "今天 08:30", text: "好，我來出一支限量倒數的限時動態素材", attachment: "玩具限量倒數_素材.mp4" },
    ],
    tasks: [
      { text: "製作限量倒數限時動態素材", assignee: "小", aColor: "#5e5ce6", due: "04/03", status: "doing", done: false },
      { text: "加碼投放最後衝刺預算", assignee: "行", aColor: "#30d158", due: "04/03", status: "todo", done: false },
    ],
    alertsList: [
      { type: "danger", icon: "🚨", title: "04/03 即將截止", desc: "玩具自由配還剩 1 天，KPI 達成率 74%，建議加碼預算衝最後一波", time: "今天 08:00" },
    ],
  },
  {
    id: 4,
    name: "凸不壞的 Kigo 寶寶太陽眼鏡",
    brand: "龍哥嚴選",
    brandColor: "#0a84ff",
    startDate: "2026-03-20",
    endDate: "2026-04-02",
    status: "ended",
    kpi: 108,
    revenue: 198541,
    profit: 59562,
    profitRate: 30,
    todayRevenue: 0,
    orders: 763,
    cvr: 4.9,
    adSpend: 25917,
    roas: 7.5,
    ctr: 3.6,
    platforms: ["meta"],
    team: ["龍", "小"],
    teamColors: ["#ff9500", "#5e5ce6"],
    alerts: 0,
    note: "4/2 已收單",
    timeline: [
      { stage: "已談合作", date: "2026-03-05", status: "done" },
      { stage: "簽約完成", date: "2026-03-12", status: "done" },
      { stage: "素材製作中", date: "2026-03-18", status: "done" },
      { stage: "廣告上線", date: "2026-03-19", status: "done" },
      { stage: "團購開賣", date: "2026-03-20", status: "done" },
      { stage: "結案", date: "2026-04-02", status: "done" },
    ],
    messages: [],
    tasks: [],
    alertsList: [],
  },
  {
    id: 5,
    name: "PLAFARM 拉拉車＋收納箱",
    brand: "龍哥嚴選",
    brandColor: "#30d158",
    startDate: "2026-03-15",
    endDate: "2026-03-30",
    status: "ended",
    kpi: 95,
    revenue: 121847,
    profit: 36554,
    profitRate: 30,
    todayRevenue: 0,
    orders: 337,
    cvr: 3.7,
    adSpend: 17623,
    roas: 6.9,
    ctr: 2.9,
    platforms: ["meta"],
    team: ["行", "小"],
    teamColors: ["#30d158", "#5e5ce6"],
    alerts: 0,
    note: "3/30 已收單（韓國品牌）",
    timeline: [
      { stage: "已談合作", date: "2026-03-01", status: "done" },
      { stage: "簽約完成", date: "2026-03-08", status: "done" },
      { stage: "素材製作中", date: "2026-03-13", status: "done" },
      { stage: "廣告上線", date: "2026-03-14", status: "done" },
      { stage: "團購開賣", date: "2026-03-15", status: "done" },
      { stage: "結案", date: "2026-03-30", status: "done" },
    ],
    messages: [], tasks: [], alertsList: [],
  },
  {
    id: 6,
    name: "Pato Pato 巧拼",
    brand: "龍哥嚴選",
    brandColor: "#ff9500",
    startDate: "2026-03-10",
    endDate: "2026-03-30",
    status: "ended",
    kpi: 82,
    revenue: 86319,
    profit: 25896,
    profitRate: 30,
    todayRevenue: 0,
    orders: 287,
    cvr: 3.2,
    adSpend: 13847,
    roas: 6.3,
    ctr: 2.5,
    platforms: ["meta"],
    team: ["小", "行"],
    teamColors: ["#5e5ce6", "#30d158"],
    alerts: 0,
    note: "3/30 已收單",
    timeline: [
      { stage: "已談合作", date: "2026-02-28", status: "done" },
      { stage: "簽約完成", date: "2026-03-05", status: "done" },
      { stage: "素材製作中", date: "2026-03-08", status: "done" },
      { stage: "廣告上線", date: "2026-03-09", status: "done" },
      { stage: "團購開賣", date: "2026-03-10", status: "done" },
      { stage: "結案", date: "2026-03-30", status: "done" },
    ],
    messages: [], tasks: [], alertsList: [],
  },
  {
    id: 7,
    name: "媽媽友 無毒兒童美術團",
    brand: "龍哥嚴選",
    brandColor: "#5e5ce6",
    startDate: "2026-03-23",
    endDate: "2026-03-30",
    status: "ended",
    kpi: 91,
    revenue: 72418,
    profit: 21725,
    profitRate: 30,
    todayRevenue: 0,
    orders: 203,
    cvr: 3.5,
    adSpend: 9847,
    roas: 7.0,
    ctr: 2.7,
    platforms: ["meta"],
    team: ["龍", "小"],
    teamColors: ["#ff9500", "#5e5ce6"],
    alerts: 0,
    note: "3/23–3/30",
    timeline: [
      { stage: "已談合作", date: "2026-03-10", status: "done" },
      { stage: "簽約完成", date: "2026-03-16", status: "done" },
      { stage: "素材製作中", date: "2026-03-21", status: "done" },
      { stage: "廣告上線", date: "2026-03-22", status: "done" },
      { stage: "團購開賣", date: "2026-03-23", status: "done" },
      { stage: "結案", date: "2026-03-30", status: "done" },
    ],
    messages: [], tasks: [], alertsList: [],
  },
];

const fmtMoney = (n) => `$${n.toLocaleString()}`;

export default function App() {
  const [view, setView] = useState("dashboard");
  const [activeProject, setActiveProject] = useState(null);
  const [tab, setTab] = useState("sales");
  const [filter, setFilter] = useState("all");
  const [chatInput, setChatInput] = useState("");

  const openProject = (p) => { setActiveProject(p); setTab("sales"); setView("detail"); };

  const filteredProjects = PROJECTS.filter((p) => {
    if (filter === "all") return true;
    if (filter === "active") return p.status === "active";
    if (filter === "prep") return p.status === "prep";
    if (filter === "ended") return p.status === "ended";
    return true;
  });

  const totalRevenue = PROJECTS.reduce((a, b) => a + b.revenue, 0);
  const totalProfit = PROJECTS.reduce((a, b) => a + (b.profit || 0), 0);
  const activeCount = PROJECTS.filter(p => p.status === "active").length;
  const totalAlerts = PROJECTS.reduce((a, b) => a + b.alerts, 0);
  const avgRoas = PROJECTS.filter(p => p.roas > 0).reduce((a, b) => a + b.roas, 0) / PROJECTS.filter(p => p.roas > 0).length;

  return (
    <>
      <style>{FONT}{STYLES}</style>
      <div className="app">
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-mark">
              <div className="logo-icon">龍</div>
              <div className="logo-text">龍哥團購<span>專案管理系統</span></div>
            </div>
          </div>
          <nav className="sidebar-nav">
            <div className="nav-section-label">主選單</div>
            <div className={`nav-item ${view === "dashboard" ? "active" : ""}`} onClick={() => setView("dashboard")}>
              <span className="nav-icon">⊞</span><span>專案總覽</span>
            </div>
            <div className="nav-item"><span className="nav-icon">📊</span><span>銷售報表</span></div>
            <div className="nav-item"><span className="nav-icon">📣</span><span>廣告監控</span></div>
            <div className="nav-section-label">管理</div>
            <div className="nav-item"><span className="nav-icon">✅</span><span>我的任務</span></div>
            <div className="nav-item">
              <span className="nav-icon">🔔</span><span>通知中心</span>
              {totalAlerts > 0 && <span className="nav-badge">{totalAlerts}</span>}
            </div>
            <div className="nav-item"><span className="nav-icon">👥</span><span>成員管理</span></div>
            <div className="nav-section-label">設定</div>
            <div className="nav-item"><span className="nav-icon">🔗</span><span>API 串接</span></div>
            <div className="nav-item"><span className="nav-icon">⚙️</span><span>系統設定</span></div>
          </nav>
          <div className="sidebar-footer">
            <div className="user-card">
              <div className="user-avatar">龍</div>
              <div className="user-info">
                <div className="name">龍哥</div>
                <div className="role">系統管理員</div>
              </div>
            </div>
          </div>
        </aside>

        <main className="main">
          {view === "dashboard" && (
            <>
              <div className="topbar">
                <div className="topbar-title">專案總覽 <span>·</span> {new Date().toLocaleDateString("zh-TW", { month: "long", day: "numeric" })}</div>
                <div className="topbar-actions">
                  <div className="search-bar">🔍 <span>搜尋專案、品牌...</span></div>
                  <button className="btn btn-primary">＋ 新增專案</button>
                </div>
              </div>
              <div className="content">
                <div className="stats-row">
                  <div className="stat-card">
                    <div className="accent-line" style={{ background: "linear-gradient(90deg,#ff9500,transparent)" }} />
                    <div className="stat-label">總營收（含結案）</div>
                    <div className="stat-value">{fmtMoney(totalRevenue)}</div>
                    <div className="stat-change up">↑ 奶瓶機佔 {Math.round(2918437/totalRevenue*100)}%</div>
                  </div>
                  <div className="stat-card">
                    <div className="accent-line" style={{ background: "linear-gradient(90deg,#30d158,transparent)" }} />
                    <div className="stat-label">總利潤（利潤率 30%）</div>
                    <div className="stat-value" style={{ color: "#30d158" }}>{fmtMoney(totalProfit)}</div>
                    <div className="stat-sub">淨賺入袋</div>
                  </div>
                  <div className="stat-card">
                    <div className="accent-line" style={{ background: "linear-gradient(90deg,#5e5ce6,transparent)" }} />
                    <div className="stat-label">平均 ROAS</div>
                    <div className="stat-value">{avgRoas.toFixed(1)}x</div>
                    <div className="stat-change up">全案平均</div>
                  </div>
                  <div className="stat-card">
                    <div className="accent-line" style={{ background: "linear-gradient(90deg,#ff3b30,transparent)" }} />
                    <div className="stat-label">待處理警示</div>
                    <div className="stat-value" style={{ color: totalAlerts > 0 ? "#ff3b30" : "#e8eaf0" }}>{totalAlerts}</div>
                    <div className="stat-sub">上線中 {activeCount} 個案件</div>
                  </div>
                </div>

                <div className="section-header">
                  <div className="section-title">所有專案</div>
                  <div className="filter-tabs">
                    {[["all","全部"],["active","上線中"],["ended","已結束"]].map(([k,l]) => (
                      <div key={k} className={`filter-tab ${filter===k?"active":""}`} onClick={() => setFilter(k)}>{l}</div>
                    ))}
                  </div>
                </div>

                <div className="project-grid">
                  {filteredProjects.map((p) => (
                    <div key={p.id} className="project-card" onClick={() => openProject(p)}>
                      <div className="card-glow" style={{ background: p.brandColor }} />
                      <div className="card-top">
                        <div className="brand-chip">
                          <div className="brand-dot" style={{ background: p.brandColor }} />
                          <div className="brand-name">{p.brand}</div>
                        </div>
                        <div className={`status-badge ${p.status==="active"?"status-active":p.status==="prep"?"status-prep":"status-ended"}`}>
                          {p.status==="active"?"上線中":p.status==="prep"?"準備中":"已結束"}
                        </div>
                      </div>
                      <div className="card-title">{p.name}</div>
                      <div className="card-dates">📅 {p.startDate} — {p.endDate}</div>
                      <div className="kpi-bar-wrap">
                        <div className="kpi-bar-label">
                          <span>KPI 達成率</span>
                          <span style={{ color: p.kpi>=100?"#30d158":p.kpi>=70?"#ff9500":"#ff3b30" }}>{p.kpi}%</span>
                        </div>
                        <div className="kpi-bar">
                          <div className="kpi-fill" style={{ width:`${Math.min(p.kpi,100)}%`, background:p.kpi>=100?"#30d158":p.kpi>=70?"#ff9500":"#ff3b30" }} />
                        </div>
                      </div>
                      <div className="card-metrics">
                        <div className="metric-box">
                          <div className="m-label">累積營收</div>
                          <div className="m-val">{fmtMoney(p.revenue)}</div>
                        </div>
                        <div className="metric-box">
                          <div className="m-label">利潤（30%）</div>
                          <div className="m-val" style={{ color:"#30d158" }}>{fmtMoney(p.profit)}</div>
                        </div>
                      </div>
                      {p.note && <div style={{ fontSize:11, color:"#4a5068", marginTop:8 }}>{p.note}</div>}
                      <div className="card-footer">
                        <div className="avatar-stack">
                          {p.team.map((t,i) => (
                            <div key={i} className="avatar-xs" style={{ background:p.teamColors[i] }}>{t}</div>
                          ))}
                        </div>
                        {p.alerts > 0 && (
                          <div className="alert-dot">
                            <span style={{ color:"#ff3b30", fontSize:14 }}>⚠</span>
                            <span style={{ color:"#ff3b30", fontWeight:600, fontSize:11 }}>{p.alerts} 個警示</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {view === "detail" && activeProject && (
            <>
              <div className="detail-header">
                <div className="detail-back" onClick={() => setView("dashboard")}>← 返回專案總覽</div>
                <div className="detail-title-row">
                  <div className="detail-brand-badge">
                    <div style={{ width:8, height:8, borderRadius:"50%", background:activeProject.brandColor }} />
                    {activeProject.brand}
                  </div>
                  <div className="detail-title">{activeProject.name}</div>
                  <div className={`status-badge ${activeProject.status==="active"?"status-active":activeProject.status==="prep"?"status-prep":"status-ended"}`}>
                    {activeProject.status==="active"?"上線中":activeProject.status==="prep"?"準備中":"已結束"}
                  </div>
                </div>
                <div className="detail-tabs">
                  {[["sales","📊 銷售數據"],["ads","📣 廣告數據"],["timeline","🗓 進度狀態"],["chat","💬 溝通"],["tasks","✅ 任務"],
                    ["alerts",`🔔 警示${activeProject.alertsList.length>0?` (${activeProject.alertsList.length})`:""}`]
                  ].map(([k,l]) => (
                    <div key={k} className={`detail-tab ${tab===k?"active":""}`} onClick={() => setTab(k)}>{l}</div>
                  ))}
                </div>
              </div>

              <div className="detail-view">
                <div className="detail-content">

                  {tab === "sales" && (
                    <>
                      <div className="section-divider">今日數據</div>
                      <div className="data-grid-4">
                        <div className="data-card">
                          <div className="dc-label">今日營收</div>
                          <div className="dc-val dc-orange">{fmtMoney(activeProject.todayRevenue)}</div>
                        </div>
                        <div className="data-card">
                          <div className="dc-label">累積營收</div>
                          <div className="dc-val">{fmtMoney(activeProject.revenue)}</div>
                        </div>
                        <div className="data-card">
                          <div className="dc-label">累積訂單數</div>
                          <div className="dc-val">{activeProject.orders.toLocaleString()} 台</div>
                        </div>
                        <div className="data-card">
                          <div className="dc-label">轉換率 (CVR)</div>
                          <div className="dc-val" style={{ color:activeProject.cvr>=3?"#30d158":activeProject.cvr>=2?"#ff9500":"#ff3b30" }}>
                            {activeProject.cvr}%
                          </div>
                        </div>
                      </div>
                      <div className="section-divider">利潤分析</div>
                      <div className="data-grid-4" style={{ marginBottom:20 }}>
                        <div className="data-card">
                          <div className="dc-label">累積利潤（30%）</div>
                          <div className="dc-val dc-green">{fmtMoney(activeProject.profit)}</div>
                        </div>
                        <div className="data-card">
                          <div className="dc-label">平均客單價</div>
                          <div className="dc-val">{activeProject.orders>0?fmtMoney(Math.round(activeProject.revenue/activeProject.orders)):"$0"}</div>
                        </div>
                        <div className="data-card">
                          <div className="dc-label">廣告花費</div>
                          <div className="dc-val dc-red">{fmtMoney(activeProject.adSpend)}</div>
                        </div>
                        <div className="data-card">
                          <div className="dc-label">ROAS</div>
                          <div className="dc-val" style={{ color:activeProject.roas>=5?"#30d158":activeProject.roas>=3?"#ff9500":"#ff3b30" }}>
                            {activeProject.roas}x
                          </div>
                        </div>
                      </div>
                      <div className="section-divider">KPI 追蹤</div>
                      <div className="data-card" style={{ marginBottom:16 }}>
                        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                          <span style={{ fontSize:13, color:"#9aa0b8" }}>KPI 達成率</span>
                          <span style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:800, color:activeProject.kpi>=100?"#30d158":activeProject.kpi>=70?"#ff9500":"#ff3b30" }}>
                            {activeProject.kpi}%
                          </span>
                        </div>
                        <div className="kpi-bar" style={{ height:8, borderRadius:4 }}>
                          <div className="kpi-fill" style={{ width:`${Math.min(activeProject.kpi,100)}%`, height:"100%",
                            background:activeProject.kpi>=100?"#30d158":"linear-gradient(90deg,#ff9500,#ff6b00)", borderRadius:4 }} />
                        </div>
                        <div style={{ fontSize:11, color:"#4a5068", marginTop:8 }}>{activeProject.startDate} — {activeProject.endDate}</div>
                      </div>
                      {activeProject.status === "active" && (
                        <div style={{ display:"flex", gap:8 }}>
                          <button className="btn btn-primary">💰 加碼預算</button>
                          <button className="btn btn-ghost">📅 延長檔期</button>
                          <button className="btn btn-ghost" style={{ color:"#ff3b30", borderColor:"rgba(255,59,48,0.3)" }}>🛑 停止投放</button>
                        </div>
                      )}
                    </>
                  )}

                  {tab === "ads" && (
                    <>
                      <div className="section-divider">廣告投放概況</div>
                      <div className="data-grid-4">
                        <div className="data-card">
                          <div className="dc-label">廣告花費</div>
                          <div className="dc-val">{fmtMoney(activeProject.adSpend)}</div>
                        </div>
                        <div className="data-card">
                          <div className="dc-label">ROAS</div>
                          <div className="dc-val" style={{ color:activeProject.roas>=5?"#30d158":activeProject.roas>=3?"#ff9500":"#ff3b30" }}>
                            {activeProject.roas}x
                          </div>
                          <div className="dc-sub" style={{ color:"#4a5068" }}>目標 ≥ 5.0x</div>
                        </div>
                        <div className="data-card">
                          <div className="dc-label">點擊率 (CTR)</div>
                          <div className="dc-val">{activeProject.ctr}%</div>
                        </div>
                        <div className="data-card">
                          <div className="dc-label">投放平台</div>
                          <div className="dc-val" style={{ fontSize:18 }}>{activeProject.platforms.length}</div>
                          <div className="platform-pills">
                            {activeProject.platforms.map(p => (
                              <span key={p} className={`platform-pill ${p}`}>{p==="meta"?"Meta":"Google"}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="section-divider">平台明細</div>
                      <div className="data-grid-2">
                        <div className="data-card">
                          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
                            <span style={{ fontSize:13, fontWeight:600, color:"#c0c4d8" }}>Meta Ads</span>
                            <span style={{ fontSize:10, background:"rgba(48,209,88,0.1)", color:"#30d158", padding:"3px 8px", borderRadius:6, fontWeight:600 }}>已連接</span>
                          </div>
                          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                            <div><div className="dc-label">花費</div><div style={{ fontSize:14, fontWeight:700, color:"#9aa0b8" }}>{fmtMoney(Math.round(activeProject.adSpend*0.7))}</div></div>
                            <div><div className="dc-label">ROAS</div><div style={{ fontSize:14, fontWeight:700, color:"#9aa0b8" }}>{(activeProject.roas*0.95).toFixed(1)}x</div></div>
                            <div><div className="dc-label">觸及人數</div><div style={{ fontSize:14, fontWeight:700, color:"#9aa0b8" }}>{(activeProject.orders*34).toLocaleString()}</div></div>
                            <div><div className="dc-label">點擊數</div><div style={{ fontSize:14, fontWeight:700, color:"#9aa0b8" }}>{(activeProject.orders*2).toLocaleString()}</div></div>
                          </div>
                        </div>
                        <div className="data-card">
                          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
                            <span style={{ fontSize:13, fontWeight:600, color:"#c0c4d8" }}>Shopify 訂單</span>
                            <span style={{ fontSize:10, background:"rgba(48,209,88,0.1)", color:"#30d158", padding:"3px 8px", borderRadius:6, fontWeight:600 }}>已連接</span>
                          </div>
                          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                            <div><div className="dc-label">總訂單</div><div style={{ fontSize:14, fontWeight:700, color:"#9aa0b8" }}>{activeProject.orders.toLocaleString()} 台</div></div>
                            <div><div className="dc-label">平均客單</div><div style={{ fontSize:14, fontWeight:700, color:"#9aa0b8" }}>{activeProject.orders>0?fmtMoney(Math.round(activeProject.revenue/activeProject.orders)):"$0"}</div></div>
                            <div><div className="dc-label">退款率</div><div style={{ fontSize:14, fontWeight:700, color:"#9aa0b8" }}>1.2%</div></div>
                            <div><div className="dc-label">退貨率</div><div style={{ fontSize:14, fontWeight:700, color:"#9aa0b8" }}>2.4%</div></div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {tab === "timeline" && (
                    <>
                      <div className="section-divider">專案進度軸</div>
                      <div className="timeline">
                        {activeProject.timeline.map((item, i) => (
                          <div key={i} className="tl-item">
                            <div className={`tl-dot ${item.status}`} />
                            <div className={`tl-body ${item.status}`}>
                              <div className="tl-stage">{item.stage}</div>
                              <div className="tl-date">
                                {item.status==="done"?`✓ ${item.date}`:item.status==="current"?`🔄 進行中`:` ⏳ 預計 ${item.date}`}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {tab === "chat" && (
                    <>
                      <div className="section-divider">專案討論區</div>
                      <div className="chat-area">
                        {activeProject.messages.length === 0 ? (
                          <div style={{ textAlign:"center", color:"#3a4058", fontSize:13, padding:"40px 0" }}>目前還沒有訊息，開始討論吧 💬</div>
                        ) : activeProject.messages.map((m,i) => (
                          <div key={i} className="chat-msg">
                            <div className="msg-avatar" style={{ background:m.color }}>{m.name[0]}</div>
                            <div>
                              <div className="msg-header"><span className="msg-name">{m.name}</span><span className="msg-time">{m.time}</span></div>
                              <div className="msg-text">{m.text}</div>
                              {m.attachment && <div className="msg-attachment">📎 {m.attachment}</div>}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="chat-input-row">
                        <input className="chat-input" placeholder="輸入訊息... 可用 @ 提及成員" value={chatInput} onChange={e => setChatInput(e.target.value)} />
                        <span style={{ fontSize:14, cursor:"pointer", color:"#3a4058" }}>📎</span>
                        <button className="btn btn-primary btn-sm" onClick={() => setChatInput("")}>送出</button>
                      </div>
                    </>
                  )}

                  {tab === "tasks" && (
                    <>
                      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
                        <div className="section-divider" style={{ flex:1, marginBottom:0 }}>任務清單</div>
                        <button className="btn btn-primary btn-sm">＋ 新增任務</button>
                      </div>
                      {activeProject.tasks.length === 0 ? (
                        <div style={{ textAlign:"center", color:"#3a4058", fontSize:13, padding:"40px 0" }}>還沒有任務</div>
                      ) : (
                        <div className="task-list">
                          {activeProject.tasks.map((t,i) => (
                            <div key={i} className="task-item">
                              <div className={`task-check ${t.done?"done":""}`} />
                              <div className={`task-text ${t.done?"done-text":""}`}>{t.text}</div>
                              <div className="task-assignee" style={{ background:t.aColor }}>{t.assignee}</div>
                              <div className="task-due">{t.due}</div>
                              <div className={`task-status ${t.status==="todo"?"ts-todo":t.status==="doing"?"ts-doing":"ts-done"}`}>
                                {t.status==="todo"?"待做":t.status==="doing"?"進行中":"完成"}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  {tab === "alerts" && (
                    <>
                      <div className="section-divider">即時警示</div>
                      {activeProject.alertsList.length === 0 ? (
                        <div style={{ textAlign:"center", color:"#3a4058", fontSize:13, padding:"40px 0" }}>
                          <div style={{ fontSize:32, marginBottom:8 }}>✅</div>目前沒有警示，一切正常！
                        </div>
                      ) : (
                        <div className="alert-list">
                          {activeProject.alertsList.map((a,i) => (
                            <div key={i} className={`alert-item ${a.type}`}>
                              <div className="alert-icon">{a.icon}</div>
                              <div className="alert-content">
                                <div className="a-title">{a.title}</div>
                                <div className="a-desc">{a.desc}</div>
                                <div className="a-time">{a.time}</div>
                              </div>
                              <button className="btn btn-ghost btn-sm" style={{ margin:"auto 0", flexShrink:0 }}>處理</button>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
}
