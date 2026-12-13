function format_rate(data) {
    const rate = Number(data);
    if (data === null || data === undefined || data === "" || isNaN(rate)) {
        return "⭐ Нет оценок";
    }

    return `⭐ ${rate.toFixed(1)}`;
}

export default format_rate;