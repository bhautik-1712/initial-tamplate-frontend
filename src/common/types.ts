export interface Callback { (): void; }

export interface BooleanCallback { (data?: boolean): void; }

export interface PaginationType {
    page?: number;
    limit?: number;
    searchKey: string;
    status?: string | number;
    sortKey?: string;
    sortBy?: number | string;
}

export type FilterType = { sortBy: number, sortKey: string }

export interface ForgotPasswordFormData {
    email: string;
}

export interface LoginParams {
    email: string;
    password: string;
}

export interface ResetPasswordParams {
    email: string;
    password: string;
    otp: number;
}

export interface CMSUpdate {
    slug: string;
    title: string;
    cmsId?: string;
    description: string;
    descriptionEl: string;
}

export interface DailyTargetDelete {
    dailyTargetId: string;
    status: number;
}

export interface GoalDelete {
    goalId: string;
    status: number;
}

export interface ActivityStatusDelete {
    activityStatusId: string;
    status: number;
}

export interface FoodCategoryDelete {
    foodCategoryId: string;
    status: number;
}

export interface CMSParams {
    description: string;
    descriptionEl: string;
}

export interface CMSData {
    cms: {
        data: {
            cmsId: string;
            description: string;
            descriptionEl: string;
            title: string;
        }
    } | null,
    isLoading: boolean;
    isUpdateLoading: boolean;
}

export interface ConfigurationFormData {
    minHeightInFt: number;
    maxHeightInFt: number;
    minHeightInCm: number;
    maxHeightInCm: number;
    minWeightInKg: number;
    maxWeightInKg: number;
    minWeightInLbs: number;
    maxWeightInLbs: number;
}
