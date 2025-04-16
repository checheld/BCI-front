export interface LocationShift {
    _id: string;
    address: string;
    city: string;
    company_id: {
        _id: string;
        name: string;
        description: string;
        timezone: string;
        created_at: string;
        __v: number;
    };
    country: string;
    created_at: string;
    lat: string;
    lng: string;
    name: string;
    shifts: any[];
}
