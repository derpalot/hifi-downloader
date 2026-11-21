import { ReactNode } from 'react';

export interface Column<T> {
    header: string;
    render: (item: T) => ReactNode;
}
