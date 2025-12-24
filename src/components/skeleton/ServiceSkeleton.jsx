import React from 'react';

const ServiceSkeleton = () => {
    return (
        <div className="card card-compact w-full bg-base-100 shadow-xl">
      {/* Image skeleton */}
      <div className="skeleton h-48 w-full"></div>

      {/* Card body skeleton */}
      <div className="card-body space-y-4">
        {/* Title and rating skeleton */}
        <div className="flex justify-between">
          <div className="skeleton h-6 w-2/3"></div>
          <div className="skeleton h-6 w-16"></div>
        </div>

        {/* Location and availability skeleton */}
        <div className="space-y-2">
          <div className="skeleton h-4 w-3/4"></div>
          <div className="skeleton h-4 w-full"></div>
        </div>

        {/* Pricing skeleton */}
        <div className="grid grid-cols-3 gap-2">
          <div className="skeleton h-12 rounded-lg"></div>
          <div className="skeleton h-12 rounded-lg"></div>
          <div className="skeleton h-12 rounded-lg"></div>
        </div>

        {/* Badges skeleton */}
        <div className="flex gap-2">
          <div className="skeleton h-6 w-16 rounded-full"></div>
          <div className="skeleton h-6 w-20 rounded-full"></div>
          <div className="skeleton h-6 w-24 rounded-full"></div>
        </div>

        {/* Features skeleton */}
        <div className="space-y-2">
          <div className="skeleton h-4 w-full"></div>
          <div className="skeleton h-4 w-5/6"></div>
          <div className="flex gap-1">
            <div className="skeleton h-6 w-12"></div>
            <div className="skeleton h-6 w-14"></div>
            <div className="skeleton h-6 w-10"></div>
          </div>
        </div>

        {/* Buttons skeleton */}
        <div className="flex justify-between mt-4">
          <div className="skeleton h-10 w-32 rounded-lg"></div>
          <div className="skeleton h-10 w-28 rounded-lg"></div>
        </div>
      </div>
    </div>
    );
};

export default ServiceSkeleton;