import { DollarSign, ShoppingCart, TrendingUp, Users } from "lucide-react";

export const statsMock = [
    {
        title: 'Total Users',
        value: '24,567',
        change: '+12.5% from last month',
        changeType: 'positive' as const,
        icon: Users,
        color: 'bg-blue-500'
    },
    {
        title: 'Revenue',
        value: '$84,230',
        change: '+8.2% from last month',
        changeType: 'positive' as const,
        icon: DollarSign,
        color: 'bg-green-500'
    },
    {
        title: 'Orders',
        value: '1,429',
        change: '-2.4% from last month',
        changeType: 'negative' as const,
        icon: ShoppingCart,
        color: 'bg-purple-500'
    },
    {
        title: 'Conversion Rate',
        value: '3.24%',
        change: '+0.3% from last month',
        changeType: 'positive' as const,
        icon: TrendingUp,
        color: 'bg-orange-500'
    }
];


export const chartDataMock = [
    { label: 'Desktop', value: 65 },
    { label: 'Mobile', value: 28 },
    { label: 'Tablet', value: 7 },
];

export const performanceDataMock = [
    { label: 'Page Views', value: 24567 },
    { label: 'Sessions', value: 18234 },
    { label: 'Users', value: 12847 },
    { label: 'Bounce Rate', value: 23 },
];