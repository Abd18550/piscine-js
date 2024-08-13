function getAcceleration(obj) {
    if (obj.m !== undefined && obj.f !== undefined) {
        return obj.f / obj.m;
    } else if (obj.Δv !== undefined && obj.Δt !== undefined) {
        return obj.Δv / obj.Δt;
    } else if (obj.d !== undefined && obj.t !== undefined) {
        return (2 * obj.d) / (obj.t ** 2);
    } else {
        return "impossible";
    }
}