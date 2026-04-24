"use client";

import React, { useState, useEffect } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

const categories = [
  "EC",
  "ふるさと納税",
  "ファイリング朝",
  "ファイリング夜",
  "冷蔵出荷",
  "常温出荷",
];

const pastelColors = [
  "#CFF5E7",
  "#B8EAD9",
  "#A0E0CB",
  "#89D6BD",
  "#73CCAF",
  "#5CC2A1",
];

export default function Page() {
  const [records, setRecords] = useState<any[]>([]);
  const [category, setCategory] = useState(categories[0]);
  const [memo, setMemo] = useState("");
  const [priority, setPriority] = useState(1);
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 16)
  );
  const [toast, setToast] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("miss_records");
    if (saved) setRecords(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("miss_records", JSON.stringify(records));
  }, [records]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2000);
  };

  const addRecord = () => {
    const newRecord = {
      id: Date.now(),
      category,
      memo,
      priority,
      date,
    };
    setRecords([...records, newRecord]);
    setMemo("");
    setPriority(1);
    showToast("追加したよ🍏");
  };

  const deleteRecord = (id: number) => {
    if (!confirm("削除する？")) return;
    setRecords(records.filter((r) => r.id !== id));
    showToast("削除したよ🍏");
  };

  const getDailyData = () => {
    const today = new Date().toDateString();
    return categories.map((cat) => ({
      name: cat,
      value: records.filter(
        (r) =>
          new Date(r.date).toDateString() === today &&
          r.category === cat
      ).length,
    }));
  };

  const getMonthlyData = () => {
    const now = new Date();
    return categories.map((cat) => ({
      name: cat,
      value: records.filter((r) => {
        const d = new Date(r.date);
        return (
          d.getMonth() === now.getMonth() &&
          d.getFullYear() === now.getFullYear() &&
          r.category === cat
        );
      }).length,
    }));
  };

  return (
    <div style={{ padding: 16, background: "#f0fdf4", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 24, color: "#16a34a" }}>🍏 ミス管理簿</h1>

      {toast && (
        <div
          style={{
            position: "fixed",
            top: 20,
            left: "50%",
            transform: "translateX(-50%)",
            background: "#4ade80",
            color: "white",
            padding: "8px 16px",
            borderRadius: 12,
          }}
        >
          {toast}
        </div>
      )}

      {/* カテゴリ */}
      <div style={{ display: "flex", overflowX: "auto", gap: 8, marginTop: 16 }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              padding: "6px 12px",
              borderRadius: 999,
              border: "none",
              background:
                category === cat ? "#4ade80" : "#dcfce7",
            }}
          >
            🍏 {cat}
          </button>
        ))}
      </div>

      {/* 入力 */}
      <div style={{ marginTop: 16 }}>
        <input
          placeholder="メモ"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          style={{ width: "100%", padding: 8, marginBottom: 8 }}
        />

        <div>
          {[1, 2, 3].map((p) => (
            <button
              key={p}
              onClick={() => setPriority(p)}
              style={{
                marginRight: 8,
                padding: "4px 8px",
                background:
                  priority === p ? "#4ade80" : "#dcfce7",
              }}
            >
              ★{p}
            </button>
          ))}
        </div>

        <input
          type="datetime-local"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={{ width: "100%", marginTop: 8 }}
        />

        <button
          onClick={addRecord}
          style={{
            marginTop: 8,
            width: "100%",
            padding: 10,
            background: "#4ade80",
            border: "none",
          }}
        >
          追加
        </button>
      </div>

      {/* グラフ */}
      <div style={{ height: 200, marginTop: 20 }}>
        <h3>今日</h3>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={getDailyData()} dataKey="value">
              {pastelColors.map((c, i) => (
                <Cell key={i} fill={c} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div style={{ height: 200 }}>
        <h3>今月</h3>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={getMonthlyData()} dataKey="value">
              {pastelColors.map((c, i) => (
                <Cell key={i} fill={c} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* 履歴 */}
      <div style={{ marginTop: 16 }}>
        {records.map((r) => (
          <div
            key={r.id}
            style={{
              borderBottom: "1px solid #ddd",
              padding: 8,
            }}
          >
            <div>
              🍏 {r.category} ★{r.priority}
            </div>
            <div>{r.memo}</div>
            <div style={{ fontSize: 12 }}>
              {new Date(r.date).toLocaleString()}
            </div>
            <button onClick={() => deleteRecord(r.id)}>削除</button>
          </div>
        ))}
      </div>
    </div>
  );
}
