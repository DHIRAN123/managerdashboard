"use client";

import { useState } from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "../components/ui/select";
import { Input } from "@/components/ui/input";
import { Download, CalendarIcon } from "lucide-react";

export default function Home() {
  const [filters, setFilters] = useState({
    exam: "all",
    center: "all",
    service: "all",
    dayType: "all",
    status: "all",
    geoVerified: "all",
    fromDate: "",
    toDate: "",
  });

  return (
    <main className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 rounded-xl shadow-md flex justify-between items-center">
        <div>
          <h1 className="text-lg font-bold">Innovatiview Ops</h1>
          <p className="text-sm opacity-80">Manager Dashboard</p>
        </div>
        <div className="text-sm">manager@demo.com</div>
      </div>

      {/* Submissions Dashboard */}
      <div>
        <h2 className="text-2xl font-bold">Submissions Dashboard</h2>
        <p className="text-gray-600">
          Review and manage operator submissions
        </p>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <CardContent className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Select defaultValue="all">
            <SelectTrigger><SelectValue placeholder="All Exams" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Exams</SelectItem>
              <SelectItem value="exam1">Exam 1</SelectItem>
              <SelectItem value="exam2">Exam 2</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all">
            <SelectTrigger><SelectValue placeholder="All Centers" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Centers</SelectItem>
              <SelectItem value="center1">Center 1</SelectItem>
              <SelectItem value="center2">Center 2</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all">
            <SelectTrigger><SelectValue placeholder="All Services" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Services</SelectItem>
              <SelectItem value="service1">Service 1</SelectItem>
              <SelectItem value="service2">Service 2</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all">
            <SelectTrigger><SelectValue placeholder="All Types" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="type1">Type 1</SelectItem>
              <SelectItem value="type2">Type 2</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all">
            <SelectTrigger><SelectValue placeholder="All Statuses" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
            </SelectContent>
          </Select>

          <Select defaultValue="all">
            <SelectTrigger><SelectValue placeholder="Geo Verified" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="yes">Geo verified Yes</SelectItem>
              <SelectItem value="no">No</SelectItem>
            </SelectContent>
          </Select>

          <Input type="date" placeholder="From Date" />
          <Input type="date" placeholder="To Date" />

          <div className="flex items-center justify-center md:justify-end col-span-1 md:col-span-4">
            <Button className="bg-green-600 hover:bg-green-700 text-white">
              <Download className="w-4 h-4 mr-2" /> Export CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Empty State */}
      <div className="flex flex-col items-center justify-center py-20 text-gray-500">
        <CalendarIcon className="w-12 h-12 mb-4 opacity-40" />
        <p className="font-medium">No submissions found</p>
      </div>
    </main>
  );
}
