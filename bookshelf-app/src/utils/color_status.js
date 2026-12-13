function color_status(data) {
    if(data === 'want') {
        return 'is-warning'
    }
    if(data === 'reading') {
        return 'is-info'
    }
    if(data === 'done') {
        return 'is-success'
    };
    return 'is-light';
}
export default color_status;