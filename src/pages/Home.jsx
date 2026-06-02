import React from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import DataTable from "@/components/DataTable";

function Home() {
  const banners = [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200",
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200",
    "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=1200",
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
        <Carousel
          opts={{
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {banners.map((image, index) => (
              <CarouselItem key={index}>
                <div className="overflow-hidden rounded-xl shadow-md">
                  <img
                    src={image}
                    alt={`Banner ${index + 1}`}
                    className="h-[220px] md:h-[320px] lg:h-[400px] w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          <CarouselPrevious className="left-4 bg-white shadow-lg" />
          <CarouselNext className="right-4 bg-white shadow-lg" />
        </Carousel>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-6 mt-6">
        <div className="bg-white rounded-xl shadow-sm border p-4">
          <DataTable />
        </div>
      </div>
    </div>
  );
}

export default Home;
