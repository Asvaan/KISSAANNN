// Map helper utilities for land parcel management

/**
 * Generate a realistic land parcel polygon around a center point
 * @param centerLat - Center latitude
 * @param centerLng - Center longitude
 * @param sizeHectares - Approximate size in hectares
 * @param shape - 'rectangular' or 'irregular'
 * @returns Array of [lng, lat] coordinates forming a polygon
 */
export const generateLandParcel = (
    centerLat: number,
    centerLng: number,
    sizeHectares: number,
    shape: 'rectangular' | 'irregular' = 'rectangular'
): [number, number][] => {
    // Approximate conversion: 1 hectare ≈ 100m x 100m
    // At this latitude, roughly 0.0009 degrees ≈ 100m
    const sizeFactor = Math.sqrt(sizeHectares) * 0.0009;

    if (shape === 'rectangular') {
        // Create a rectangular plot with slight rotation for realism
        const rotation = (Math.random() - 0.5) * 0.3; // Random rotation ±0.15 radians
        const aspectRatio = 0.6 + Math.random() * 0.8; // Random aspect ratio 0.6-1.4

        const halfWidth = sizeFactor * aspectRatio;
        const halfHeight = sizeFactor / aspectRatio;

        const corners = [
            [-halfWidth, -halfHeight],
            [halfWidth, -halfHeight],
            [halfWidth, halfHeight],
            [-halfWidth, halfHeight],
        ];

        // Apply rotation and translate to center
        return corners.map(([x, y]) => {
            const rotatedX = x * Math.cos(rotation) - y * Math.sin(rotation);
            const rotatedY = x * Math.sin(rotation) + y * Math.cos(rotation);
            return [centerLng + rotatedX, centerLat + rotatedY];
        });
    } else {
        // Create an irregular polygon with 5-7 sides
        const sides = 5 + Math.floor(Math.random() * 3);
        const points: [number, number][] = [];

        for (let i = 0; i < sides; i++) {
            const angle = (i / sides) * Math.PI * 2;
            const radiusVariation = 0.7 + Math.random() * 0.6; // 0.7-1.3
            const radius = sizeFactor * radiusVariation;

            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            points.push([centerLng + x, centerLat + y]);
        }

        return points;
    }
};

/**
 * Calculate the area of a polygon in hectares (approximate)
 * @param coordinates - Array of [lng, lat] coordinates
 * @returns Approximate area in hectares
 */
export const calculatePolygonArea = (coordinates: [number, number][]): number => {
    if (coordinates.length < 3) return 0;

    let area = 0;
    for (let i = 0; i < coordinates.length; i++) {
        const j = (i + 1) % coordinates.length;
        area += coordinates[i][0] * coordinates[j][1];
        area -= coordinates[j][0] * coordinates[i][1];
    }

    area = Math.abs(area) / 2;

    // Convert from square degrees to hectares (very approximate)
    // At this latitude, 1 degree ≈ 111km, so 1 sq degree ≈ 12321 sq km ≈ 1,232,100 hectares
    const hectares = area * 1232100;

    return Math.round(hectares * 10) / 10; // Round to 1 decimal
};

/**
 * Check if a point is inside a polygon
 * @param point - [lng, lat] point to check
 * @param polygon - Array of [lng, lat] coordinates forming the polygon
 * @returns true if point is inside polygon
 */
export const isPointInPolygon = (
    point: [number, number],
    polygon: [number, number][]
): boolean => {
    const [x, y] = point;
    let inside = false;

    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [xi, yi] = polygon[i];
        const [xj, yj] = polygon[j];

        const intersect = ((yi > y) !== (yj > y)) &&
            (x < (xj - xi) * (y - yi) / (yj - yi) + xi);

        if (intersect) inside = !inside;
    }

    return inside;
};

/**
 * Get the bounding box of a polygon
 * @param coordinates - Array of [lng, lat] coordinates
 * @returns Bounding box {minLng, maxLng, minLat, maxLat}
 */
export const getPolygonBounds = (coordinates: [number, number][]) => {
    if (coordinates.length === 0) {
        return { minLng: 0, maxLng: 0, minLat: 0, maxLat: 0 };
    }

    let minLng = coordinates[0][0];
    let maxLng = coordinates[0][0];
    let minLat = coordinates[0][1];
    let maxLat = coordinates[0][1];

    coordinates.forEach(([lng, lat]) => {
        minLng = Math.min(minLng, lng);
        maxLng = Math.max(maxLng, lng);
        minLat = Math.min(minLat, lat);
        maxLat = Math.max(maxLat, lat);
    });

    return { minLng, maxLng, minLat, maxLat };
};

/**
 * Get color scheme for farmer recommendation status
 * @param recommendation - Farmer recommendation status
 * @returns Object with border and fill colors
 */
export const getStatusColor = (recommendation: 'APPROVED' | 'REVIEW' | 'REJECTED') => {
    switch (recommendation) {
        case 'APPROVED':
            return {
                border: '#10b981', // emerald-500
                fill: 'rgba(16, 185, 129, 0.15)',
                glow: 'rgba(16, 185, 129, 0.4)',
            };
        case 'REVIEW':
            return {
                border: '#f59e0b', // amber-500
                fill: 'rgba(245, 158, 11, 0.15)',
                glow: 'rgba(245, 158, 11, 0.4)',
            };
        case 'REJECTED':
            return {
                border: '#ef4444', // red-500
                fill: 'rgba(239, 68, 68, 0.15)',
                glow: 'rgba(239, 68, 68, 0.4)',
            };
    }
};

/**
 * Get the center point of a polygon
 * @param coordinates - Array of [lng, lat] coordinates
 * @returns Center point [lng, lat]
 */
export const getPolygonCenter = (coordinates: [number, number][]): [number, number] => {
    if (coordinates.length === 0) return [0, 0];

    let sumLng = 0;
    let sumLat = 0;

    coordinates.forEach(([lng, lat]) => {
        sumLng += lng;
        sumLat += lat;
    });

    return [sumLng / coordinates.length, sumLat / coordinates.length];
};
