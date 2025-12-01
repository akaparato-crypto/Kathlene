"use client";

import { jwtDecode } from "jwt-decode";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardHome() {
  const [username, setUsername] = useState<string>("Guest");
  const [token, setToken] = useState<string | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const storedToken = localStorage.getItem("token");
    setToken(storedToken);

    if (storedToken) {
      try {
        const decoded: any = jwtDecode(storedToken);
       
        setUsername(decoded.username || decoded.sub || decoded.name || "User");
      } catch (error) {
        console.error("Token error", error);
      }
    }
  }, []);

  if (!isMounted) return null; 
  if (!token) return null;     

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-slate-500">
          Welcome back, <span className="font-semibold text-slate-800">{username}</span>. Here is your overview.
        </p>
      </div>

      
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <span className="text-slate-400">💰</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45,231.89</div>
            <p className="text-xs text-slate-500">+20.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
            <span className="text-slate-400">👥</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+2350</div>
            <p className="text-xs text-slate-500">+180.1% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Server Status</CardTitle>
            <span className="text-green-500">●</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Online</div>
            <p className="text-xs text-slate-500">Latency: 24ms</p>
          </CardContent>
        </Card>
      </div>

      
      <Card className="border-slate-200 bg-slate-50">
        <CardHeader>
          <CardTitle className="text-lg">Developer Information</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">Your Session Token</label>
            <div className="relative">
              <div className="p-4 rounded-md bg-slate-950 text-slate-50 font-mono text-xs break-all shadow-inner">
                {token}
              </div>
            </div>
            <p className="text-xs text-slate-500 pt-1">
              This token authenticates your requests to the backend API.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}