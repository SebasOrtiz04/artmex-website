/**
 * Calcula la diferencia entre dos tiempos en formato "HH:MM" o "HH:MM:SS" o "HH:MM:SS.mmm".
 * Por defecto, si el tiempo `end` es anterior a `start` se asume que `end` es del día siguiente
 * (cruce de medianoche). Puedes pasar { allowNextDay: false } para no permitir ese comportamiento
 * y obtener un resultado negativo en su lugar.
 *
 * Retorna null si el formato es inválido, o un objeto similar a timeBetweenDates:
 * { days, hours, minutes, seconds, milliseconds, totalMilliseconds, isNegative, toString }
 */
export function timeBetweenTimes(startTime, endTime, opts = { allowNextDay: false }) {
    const MS_DAY = 24 * 60 * 60 * 1000;

    const parseTime = (s) => {
        if (typeof s !== 'string') return null;
        const [main, msPart] = s.split('.');
        const parts = main.split(':').map(p => p.trim());
        if (parts.length < 2 || parts.length > 3) return null;
        const hh = Number(parts[0]);
        const mm = Number(parts[1]);
        const ss = parts[2] ? Number(parts[2]) : 0;
        const ms = msPart ? Number(msPart.padEnd(3, '0').slice(0, 3)) : 0;
        if (
            Number.isNaN(hh) || Number.isNaN(mm) || Number.isNaN(ss) || Number.isNaN(ms) ||
            hh < 0 || hh > 23 || mm < 0 || mm > 59 || ss < 0 || ss > 59 || ms < 0 || ms > 999
        ) return null;
        return hh * 3600000 + mm * 60000 + ss * 1000 + ms;
    };

    const a = parseTime(startTime);
    const b = parseTime(endTime);
    if (a === null || b === null) return null;

    let diff = b - a;
    let isNegative = diff < 0;
    if (diff < 0 && opts.allowNextDay) {
        diff += MS_DAY;
        isNegative = false;
    }

    const days = Math.floor(diff / MS_DAY);
    diff -= days * MS_DAY;
    const hours = Math.floor(diff / (60 * 60 * 1000));
    diff -= hours * 60 * 60 * 1000;
    const minutes = Math.floor(diff / (60 * 1000));
    diff -= minutes * 60 * 1000;
    const seconds = Math.floor(diff / 1000);
    const milliseconds = diff - seconds * 1000;

    return {
        days,
        hours,
        minutes,
        seconds,
        milliseconds,
        totalMilliseconds: Math.abs((b - a) + (opts.allowNextDay && b - a < 0 ? MS_DAY : 0)),
        isNegative,
        toString() {
            const h = String(hours).padStart(2, '0');
            const m = String(minutes).padStart(2, '0');
            const s = String(seconds).padStart(2, '0');
            return `${isNegative ? '-' : ''}${h}:${m}:${s}`;
        }
    };
}

// Convierte milisegundos en objeto legible de tiempo
function msToTimeObject(ms) {
    const isNegative = ms < 0;
    let diff = Math.abs(ms);
    const MS_DAY = 24 * 60 * 60 * 1000;
    const days = Math.floor(diff / MS_DAY);
    diff -= days * MS_DAY;
    const hours = Math.floor(diff / (60 * 60 * 1000));
    diff -= hours * 60 * 60 * 1000;
    const minutes = Math.floor(diff / (60 * 1000));
    diff -= minutes * 60 * 1000;
    const seconds = Math.floor(diff / 1000);
    const milliseconds = diff - seconds * 1000;

    return {
        days,
        hours,
        minutes,
        seconds,
        milliseconds,
        totalMilliseconds: Math.abs(ms),
        isNegative,
        toString() {
            const h = String(hours).padStart(2, '0');
            const m = String(minutes).padStart(2, '0');
            const s = String(seconds).padStart(2, '0');
            return `${isNegative ? '-' : ''} ${h}:${m}:${s}`;
        },
        asHoursDecimal() {
            return ms / (60 * 60 * 1000);
        }
    };
}

// Resta lunchMs de totalMs y devuelve un objeto de tiempo
function computeEffectiveFromClocks(totalMs, lunchMs) {
    if (typeof totalMs !== 'number') totalMs = Number(totalMs) || 0;
    if (typeof lunchMs !== 'number') lunchMs = Number(lunchMs) || 0;
    const effective = totalMs - lunchMs;
    return msToTimeObject(effective);
}

/**
 * Calcula el tiempo faltante restando el tiempo efectivo al tiempo esperado
 * 
 * @param {string} expectedTime - Tiempo esperado en formato "HH:MM:SS"
 * @param {string} effectiveTime - Tiempo efectivo en formato "HH:MM:SS"
 * @returns {string} Diferencia en formato "HH:MM:SS" (precedido de - si es tiempo de más)
 * 
 * @example
 * calculateMissingTime("10:00:00", "07:30:00") // "02:30:00" (faltan 2h 30m)
 * calculateMissingTime("10:00:00", "17:47:16") // "-07:47:16" (se trabajó 7h 47m 16s de más)
 */
export function calculateMissingTime(expectedTime, effectiveTime) {
    const parseTime = (timeStr) => {
        if (!timeStr || timeStr === '-') return 0;
        const parts = timeStr.split(':').map(p => parseInt(p, 10));
        const hours = parts[0] || 0;
        const minutes = parts[1] || 0;
        const seconds = parts[2] || 0;
        return hours * 3600 + minutes * 60 + seconds;
    };

    const expectedSeconds = parseTime(expectedTime);
    const effectiveSeconds = parseTime(effectiveTime);
    const diffSeconds = expectedSeconds - effectiveSeconds;

    const isNegative = diffSeconds < 0;
    const absDiff = Math.abs(diffSeconds);

    const hours = Math.floor(absDiff / 3600);
    const minutes = Math.floor((absDiff % 3600) / 60);
    const seconds = absDiff % 60;

    const sign = isNegative ? '+' : '-';
    return `${sign}${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export const prepareScheduleReport = (days, user) => {
    const cookedReport = [];

    if (!user) return [];
    console.log(user)
    const hasLunch = user?.WorkSchedule?.LunchHour ? true : false; // (removed unused variable)
    const userClockIn = user?.WorkSchedule?.clockIn ? user?.WorkSchedule?.clockIn : null;
    const userClockOut = user?.WorkSchedule?.clockOut ? user?.WorkSchedule?.clockOut : null;

    days.forEach((day, key) => {

        const fecha = new Date(day);
        const stringDate = `${fecha.getFullYear()}-${(fecha.getMonth() + 1).toString().padStart(2, '0')}-${fecha.getDate().toString().padStart(2, '0')}`;
        const currentAttendance = user?.Attendances?.find(att => att?.date === stringDate);
        const setHour = key => currentAttendance && currentAttendance?.Clocks?.find(clk => clk?.ClockType?.name === key)?.hour || "-";

        const clockIn = setHour('ClockIn');
        const LunchClockOut = setHour('LunchClockOut');
        const LunchClockIn = setHour('LunchClockIn');
        const clockOut = setHour('ClockOut');

        const totalHoursObj = timeBetweenTimes(clockIn, clockOut, { allowNextDay: true });
        const lunchTimeObj = hasLunch ? timeBetweenTimes(LunchClockOut, LunchClockIn, { allowNextDay: true }) : null;
        const totalHours = totalHoursObj?.toString() || '-';
        const lunchTime = lunchTimeObj?.toString() || "-";
        const expectedHours = timeBetweenTimes(userClockIn, userClockOut, { allowNextDay: true })?.toString() || "-";
        const effectiveTime =
            !hasLunch
                ? totalHours
                : (totalHoursObj ? computeEffectiveFromClocks(totalHoursObj.totalMilliseconds, lunchTimeObj?.totalMilliseconds || 0).toString() : '')
        const balance = calculateMissingTime(expectedHours, effectiveTime)?.toString() || "-";

        const data = {
            fullDate: `${fecha.getDate()}/${fecha.getMonth() + 1}/${fecha.getFullYear()}`,
            date: fecha.getDate(),
            month: fecha.getMonth() + 1,
            year: fecha.getFullYear(),
            clockIn,
            LunchClockOut,
            LunchClockIn,
            clockOut,
            totalHours,
            lunchTime,
            effectiveTime,
            expectedHours,
            balance,
            className: `py-3 px-5 text-wrap ${key === days.length - 1 && "border-b border-blue-gray-50"}`,
            userName: user?.firstName + " " + user?.lastName,
        }

        cookedReport.push({
            className: data.className,
            cells: [
                { key: 'userName', label: data.userName, variant: "small", color: "blue-gray", typograpyClassName: "font-semibold capitalize" },
                { key: 'fullDate', label: data.fullDate },
                { key: 'clockIn', label: data.clockIn },
                { key: 'LunchClockOut', label: data.LunchClockOut },
                { key: 'LunchClockIn', label: data.LunchClockIn },
                { key: 'clockOut', label: data.clockOut },
                { key: 'totalHours', label: data.totalHours },
                { key: 'lunchTime', label: data.lunchTime },
                { key: 'effectiveTime', label: data.effectiveTime },
                { key: 'expectedHours', label: data.expectedHours },
                { key: 'balance', label: data.balance },
            ]
        })
    })

    return cookedReport
}
