
'use client';
import React from "react";
import { Button } from "../ui/button";
import { Icon } from "@iconify/react";

export default function NOAAS({ reason }: { reason: string }) {

  const [loading, setLoading] = React.useState(false);
    const handleRefresh = () => {
      if (loading) return;
      setLoading(true);
    window.location.reload();
  }

  const bgColors = [
    'bg-red-500',
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
  ]

  const getRandomColor = () => {
    const randomIndex = Math.floor(Math.random() * bgColors.length);
    return bgColors[randomIndex];
  }
  return (
    <div className="mx-4">
      <p className={`text-base font-semibold mt-4 border-b p-2 rounded-md inline-block`}>
        Need a reason to say "no"? Here's one:
      </p>
      <div className={`${getRandomColor()} text-white rounded-md min-h-[50vh] mt-4 p-6 flex flex-col justify-center items-center`}>
        <p className="text-4xl font-semibold">{reason}</p>
      </div>

      <Button onClick={handleRefresh} className="w-full mt-4" >
         {loading ? 'Loading...' : 'Get new reason'} <Icon icon="solar:refresh-circle-linear" />
      </Button>
    </div>
  );
}
