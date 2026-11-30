import math

# Camera position at entrance
th = 0.14
r_cam = 15.6
yaw = -0.05
pitch = -0.02

# Camera position
cx = r_cam * math.cos(th)
cz = r_cam * math.sin(th)
cy = 1.92

# Camera forward vector:
# tangent is (sin(th), 0, -cos(th))
# outward normal is (cos(th), 0, sin(th))
# With yaw: forward = tangent * cos(yaw) + normal * sin(yaw)
tx, tz = math.sin(th), -math.cos(th)
nx, nz = math.cos(th), math.sin(th)
fx = tx * math.cos(yaw) + nx * math.sin(yaw)
fz = tz * math.cos(yaw) + nz * math.sin(yaw)
fy = math.sin(pitch)
flen = math.sqrt(fx*fx + fy*fy + fz*fz)
fx, fy, fz = fx/flen, fy/flen, fz/flen

# Up vector is roughly (0, 1, 0)
# Right vector = forward x up = (fz, 0, -fx)
rx = fz
rz = -fx

print(f"Camera at: ({cx:.2f}, {cy:.2f}, {cz:.2f})")
print(f"Forward: ({fx:.3f}, {fy:.3f}, {fz:.3f})")

# Check points on inner wall (r = 12.22) at various angles:
for test_th in [0.12, 0.10, 0.08, 0.06, 0.04, 0.02, 0.0, -0.02, -0.04]:
    px = 12.22 * math.cos(test_th)
    pz = 12.22 * math.sin(test_th)
    dx = px - cx
    dz = pz - cz
    # Project onto forward and right
    f_dist = dx * fx + dz * fz
    r_dist = dx * rx + dz * rz
    screen_x = r_dist / f_dist if f_dist > 0 else -999
    print(f"Inner wall th={test_th:+.3f}: f_dist={f_dist:.2f}, screen_x={screen_x:+.2f}")

print("\n--- Outer wall (r = 17.98) ---")
for test_th in [0.12, 0.10, 0.08, 0.06, 0.04, 0.02, 0.0, -0.02, -0.04]:
    px = 17.98 * math.cos(test_th)
    pz = 17.98 * math.sin(test_th)
    dx = px - cx
    dz = pz - cz
    f_dist = dx * fx + dz * fz
    r_dist = dx * rx + dz * rz
    screen_x = r_dist / f_dist if f_dist > 0 else -999
    print(f"Outer wall th={test_th:+.3f}: f_dist={f_dist:.2f}, screen_x={screen_x:+.2f}")
