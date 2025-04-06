"use client";

import React, { useEffect, useState } from "react";
import Chart from "react-google-charts";

const LineChart = ({ historicalData }) => {
  const [data, setData] = useState([["Date", "Prices"]]);

  useEffect(() => {
    let dataCopy = [["Date", "Prices"]];
    if (historicalData?.prices) {
      historicalData.prices.forEach((item) => {
        const formattedDate = new Date(item[0]).toLocaleDateString().slice(0, -5);
        dataCopy.push([formattedDate, item[1]]);
      });
      setData(dataCopy);
    }
  }, [historicalData]);

  return (
    <Chart
      chartType="LineChart"
      data={data}
      width="100%"
      height="400px"
      loader={<div>Loading Chart...</div>}
      legendToggle
    />
  );
};

export default LineChart;
