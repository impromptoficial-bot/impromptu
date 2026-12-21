import sys, numpy as np
m = sys.argv[1]; x0, x1 = float(sys.argv[2]), float(sys.argv[3])
p = np.load(m + '.npy'); x, y, z = p.T
def grupos(sel):
    idx = np.argsort(x[sel]); xs = x[sel][idx]; zs = z[sel][idx]
    out = []; ini = 0
    for i in range(1, len(xs) + 1):
        if i == len(xs) or xs[i] - xs[i - 1] > 0.004:
            if i - ini >= 3: out.append((xs[ini:i].mean(), zs[ini:i].mean(), i - ini))
            ini = i
    return out
base = (x > x0) & (x < x1) & (y > -0.004) & (y < 0.006)
arriba = grupos(base & (z > 0.012) & (z < 0.06))
abajo = grupos(base & (z < -0.015) & (z > -0.06))
print('arriba', [(round(a, 4), round(b, 4), n) for a, b, n in arriba])
print('abajo ', [(round(a, 4), round(b, 4), n) for a, b, n in abajo])
