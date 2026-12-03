import { createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUsers = createAsyncThunk("users/fetchUsers", async ({ page = 1, countUsers = 5 } = {}) => {
  //сделать API отдельным элементом - возможность повторно использовать в других местах без дублирования/ другой стейт менеджер
  const response = await fetch(`https://randomuser.me/api/?page=${page}&results=${countUsers}&seed=abc`);
  console.log(`https://randomuser.me/api/?page=${page}&results=${countUsers}&seed=abc`);

  if (!response.ok) throw new Error(`HTTP ${response.status}`);

  const data = await response.json();
  return data.results;
});
