import React from "react";
import { Link } from "react-router-dom";
import { activitystatusmanagement, foodcategorymanagement, goalmanagement, usermanagement } from "../../../../config/routeConsts";
import Skeleton from "../../../../components/Skeleton";

interface DataProps {
  totalUserCount: number;
  totalActivityCount: number;
  totalFoodCategoryCount: number;
  totalGoalCount: number;
}
interface StatasticsProps {
  data: DataProps;
  isLoading: boolean;
}

const Statastics = ({ data, isLoading }: StatasticsProps) => {

  return (
    <ul className="flex items-stretch flex-wrap protected-counter">
      <li className="sm:w-1/2 xl:w-1/4">
        {isLoading ?
          <>
            <div className='flex items-start justify-center flex-col bg-white p-4' style={{ height: "130px" }}>
              <Skeleton width={40} height={40} className='mb-6' />
              <Skeleton width='80%' height={20} />
            </div>
          </>
          :
          <>
            <Link to={usermanagement} className="link" state="active">
              <h3>{data?.totalUserCount}</h3>
              <p>Total Active Users</p>
            </Link>
          </>
        }
      </li>
      <li className="sm:w-1/2 xl:w-1/4">
        {isLoading ?
          <>
            <div className='flex items-start justify-center flex-col bg-white p-4' style={{ height: "130px" }}>
              <Skeleton width={40} height={40} className='mb-6' />
              <Skeleton width='80%' height={20} />
            </div>
          </>
          :
          <>
            <Link to={activitystatusmanagement} className="link" state="active">
              <h3>{data?.totalActivityCount}</h3>
              <p>Total Activity</p>
            </Link>
          </>
        }
      </li>
      <li className="sm:w-1/2 xl:w-1/4">
        {isLoading ?
          <>
            <div className='flex items-start justify-center flex-col bg-white p-4' style={{ height: "130px" }}>
              <Skeleton width={40} height={40} className='mb-6' />
              <Skeleton width='80%' height={20} />
            </div>
          </>
          :
          <>
            <Link to={foodcategorymanagement} className="link" state="active">
              <h3>{data?.totalFoodCategoryCount}</h3>
              <p>Total Food Categories</p>
            </Link>
          </>
        }
      </li>
      <li className="sm:w-1/2 xl:w-1/4">
        {isLoading ?
          <>
            <div className='flex items-start justify-center flex-col bg-white p-4' style={{ height: "130px" }}>
              <Skeleton width={40} height={40} className='mb-6' />
              <Skeleton width='80%' height={20} />
            </div>
          </>
          :
          <>
            <Link to={goalmanagement} className="link" state="active">
              <h3>{data?.totalGoalCount}</h3>
              <p>Total Goals</p>
            </Link>
          </>
        }
      </li>
    </ul>
  );
};

export default React.memo(Statastics);
