"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { format } from "date-fns";

export default function PerformanceChart({ assessments }) {
  const chartData =
  assessments?.map((assessment, index) => ({
    index,
    date: format(new Date(assessment.createdAt), "MMM dd"),
    score: assessment.quizScore,
  })) ?? [];


  return (
    <Card className="bg-black">
      <CardHeader>
        <CardTitle className="gradient-title text-3xl md:text-4xl">
          Performance Trend
        </CardTitle>
        <CardDescription>Your quiz scores over time</CardDescription>
      </CardHeader>

      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={true}
              horizontal={true} stroke="rgba(255,255,255,0.2)" />
              <XAxis dataKey="index" tickFormatter={(i) => chartData[i]?.date}/>
              <YAxis domain={[0, 100]} />

              <Tooltip
                content={({ active, payload }) =>
                  active && payload?.length ? (
                    <div className="bg-background border rounded-lg p-2 shadow-md">
                      <p className="text-sm font-medium">
                        Score: {payload[0].value}%
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {payload[0].payload.date}
                      </p>
                    </div>
                  ) : null
                }
              />

              <Line
                type="monotone"
                dataKey="score"
                stroke="#ffffff"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
