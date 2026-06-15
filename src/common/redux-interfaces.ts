
export interface Admin {
  adminId: string;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  email: string;
  profilePicture: string;
  status: number;
}

export interface SignInState {
  token: string | null;
  adminDetails: Admin | null;
  isLoading: boolean;
}

export interface ViewProfiletate {
  userDetail: Admin | null;
  isLoading: boolean;
}

export interface GoalState {
  goalValue: number;
  goalTitle: string;
  goalTitleEl: string;
  goalId?: string;
}

export interface FoodCategoryState {
  foodCategoryTitle: string;
  foodCategoryImage: File[];
  foodCategoryId?: string | null;
}

export interface DailyTargetState {
  dailyTargetTitle: string;
  dailyTargetImage: File[];
  dailyTargetId?: string | null;
}

export interface ActivityStatus {
  activityStatusTitle: string;
  activityStatusTitleEl: string;
  activityStatusId?: string;
}

export interface RowActivityStatusState extends ActivityStatus {
  activityStatusValue: string | number;
}
export interface ActivityStatusState extends ActivityStatus {
  activityStatusValue: number;
}

export interface DashboardState {
  dashboard: {
    data: {
      totalUserCount: number,
      totalActivityCount: number;
      totalFoodCategoryCount: number;
      totalGoalCount: number;
    }
  } | null;
  isLoading: boolean;
  isUpdateLoading: boolean;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
}

export interface ApiError {
  message: string;
  code?: string;
  status?: number;
  stack?: number;
}
