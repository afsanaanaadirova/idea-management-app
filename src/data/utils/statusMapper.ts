// utils/statusMapper.ts

import { AppealsStatusEnum } from "../enum/appeals_status.enum";

type StatusTextMap = {
    [key: string]: AppealsStatusEnum;
};

const STATUS_TEXT_TO_ENUM: StatusTextMap = {
    'Yeni': AppealsStatusEnum.NEW,
    'Dəyərləndirmədə': AppealsStatusEnum.INREVIEW,
    'Ləğv edildi': AppealsStatusEnum.CANCELLED,
    'Qəbul edildi': AppealsStatusEnum.ACCEPTED,
    'Komitənin qərarı': AppealsStatusEnum.COMMITTEEDESICION,
    'Həyata keçirildi': AppealsStatusEnum.IMPLEMENTED,
    'Admin': AppealsStatusEnum.ADMIN
};

const STATUS_ENUM_TO_TEXT: Record<AppealsStatusEnum, string> = {
    [AppealsStatusEnum.NEW]: 'Yeni',
    [AppealsStatusEnum.INREVIEW]: 'Dəyərləndirmədə',
    [AppealsStatusEnum.CANCELLED]: 'Ləğv edildi',
    [AppealsStatusEnum.ACCEPTED]: 'Qəbul edildi',
    [AppealsStatusEnum.COMMITTEEDESICION]: 'Komitənin qərarı',
    [AppealsStatusEnum.IMPLEMENTED]: 'Həyata keçirildi',
    [AppealsStatusEnum.ADMIN]: 'Admin'
};

/**
 * Converts status text from database to enum value
 * @param statusText - The status text from database (e.g., "Dəyərləndirmədə")
 * @param fallback - Fallback enum value if text is not found (default: NEW)
 * @returns AppealsStatusEnum value
 */
export const getStatusEnum = (
    statusText: string,
    fallback: AppealsStatusEnum = AppealsStatusEnum.NEW
): AppealsStatusEnum => {
    const status = STATUS_TEXT_TO_ENUM[statusText];

    if (status === undefined) {
        console.warn(`Unknown status text: "${statusText}". Using fallback.`);
        return fallback;
    }

    return status;
};

/**
 * Converts enum value to status text
 * @param statusEnum - The enum value
 * @returns Status text in Azerbaijani
 */
export const getStatusText = (statusEnum: AppealsStatusEnum): string => {
    return STATUS_ENUM_TO_TEXT[statusEnum] || 'Yeni';
};

/**
 * Checks if a status text is valid
 * @param statusText - The status text to validate
 * @returns true if valid, false otherwise
 */
export const isValidStatusText = (statusText: string): boolean => {
    return statusText in STATUS_TEXT_TO_ENUM;
};

/**
 * Gets all available status texts
 * @returns Array of all status texts
 */
export const getAllStatusTexts = (): string[] => {
    return Object.keys(STATUS_TEXT_TO_ENUM);
};

/**
 * Gets all available status enums
 * @returns Array of all status enum values
 */
export const getAllStatusEnums = (): AppealsStatusEnum[] => {
    return Object.values(AppealsStatusEnum).filter(
        (value): value is AppealsStatusEnum => typeof value === 'number'
    );
};