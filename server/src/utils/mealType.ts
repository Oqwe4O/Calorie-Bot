export const getMealType = (date: Date = new Date(), timeZone: string = 'Europe/Kyiv'): string => {
    const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone,
        hour: 'numeric',
        hourCycle: 'h23'
    });

    const hour = parseInt(formatter.format(date), 10);

    if (hour < 11) return 'breakfast';
    if (hour < 16) return 'lunch';
    if (hour < 21) return 'dinner';

    return 'snack';
}
