import numpy as np
p = np.load('kastorides.npy'); x, y, z = p.T
filas = []
for a in np.arange(0.06, 0.40, 0.02):
    s = (x >= a) & (x < a + 0.02) & (np.abs(z) < 0.045) & (y > -0.003)
    if s.sum() < 10: continue
    filas.append((a + 0.01, z[s].min(), z[s].max()))
f = np.array(filas)
c = (f[:, 1] + f[:, 2]) / 2; w = f[:, 2] - f[:, 1]
for r, cc, ww in zip(f, c, w): print(f'x {r[0]:.3f} z {r[1]:.4f}..{r[2]:.4f} centro {cc:.4f} ancho {ww:.4f}')
A = np.polyfit(f[:, 0], c, 1); print('pendiente', A[0], 'angulo', np.arctan(A[0]), 'z en 0', A[1])
# puntos del diapasón: vértices con densidad alta cerca del centro, que no son la grilla
s = (x > 0.08) & (x < 0.40) & (np.abs(z - (A[0] * x + A[1])) < 0.02) & (y > -0.004)
h, e = np.histogram(x[s], bins=np.arange(0.08, 0.40, 0.002))
top = sorted(zip(h, e), reverse=True)[:12]
print('picos de densidad', sorted([(round(b + 0.001, 4), n) for n, b in top]))
