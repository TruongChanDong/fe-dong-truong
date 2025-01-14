import React from "react";
import ReactApexChart from "react-apexcharts";

const Chart = () => {
  const series = [
    {
      name: "Sales",
      data: [10, 20, 30, 40, 50],
    },
  ];

  const options = {
    chart: {
      type: "line",
      height: 350,
      zoom: {
        enabled: false, // Disable zooming
      },
    },
    stroke: {
      curve: "smooth", // Smooth the line
      width: 3, // Line thickness
    },
    xaxis: {
      categories: ["Jan", "Feb", "Mar", "Apr", "May"], // Customize x-axis labels
      title: {
        text: "Months",
        style: {
          fontSize: "14px",
          fontWeight: "bold",
          color: "#333",
        },
      },
    },
    yaxis: {
      title: {
        text: "Sales",
        style: {
          fontSize: "14px",
          fontWeight: "bold",
          color: "#333",
        },
      },
    },
    tooltip: {
      enabled: true,
      theme: "dark", // Tooltip theme
      x: {
        show: true,
        format: "dd MMM yyyy", // Format for x-axis tooltip
      },
    },
    grid: {
      show: true,
      borderColor: "#e7e7e7", // Light border for the grid
      strokeDashArray: 5, // Dashed grid lines
    },
    colors: ["#008FFB"], // Customize line color
    title: {
      text: "Monthly Sales Data",
      align: "left",
      style: {
        fontSize: "20px",
        fontWeight: "bold",
        color: "#333",
      },
    },
  };

  return (
    <div>
      <ReactApexChart
        options={options}
        series={series}
        type="line"
        height={350}
      />
    </div>
  );
};

export default Chart;
