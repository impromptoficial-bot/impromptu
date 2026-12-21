import numpy as np, json
def ajustar(nombre, trastes):
    # trastes: {n: (xa, za, xb, zb)} extremos de arriba y abajo de cada alambre.
    ns = np.array(sorted(trastes)); E = np.array([trastes[n] for n in ns])
    C = np.stack([(E[:, 0] + E[:, 2]) / 2, (E[:, 1] + E[:, 3]) / 2], 1)
    W = np.hypot(E[:, 0] - E[:, 2], E[:, 1] - E[:, 3])
    # eje: recta por los centros
    A = np.polyfit(C[:, 0], C[:, 1], 1); th = np.arctan(A[0]); u = np.array([np.cos(th), np.sin(th)])
    s = C @ u  # posición a lo largo del eje
    xs = 1 - 2 ** (-ns / 12)
    L, N = np.polyfit(xs, s, 1)
    err = np.abs(N + L * xs - s).max()
    P0 = N * u + np.array([0, A[1]]) - (np.array([0, A[1]]) @ u) * u  # punto del eje a distancia N
    # ancho del diapasón: recta en función de la fracción
    wa, wb = np.polyfit(xs, W, 1)
    w0, w12 = wb, wb + wa * 0.5
    r = dict(cejuela=[round(P0[0], 5), round(P0[1], 5)], angulo=round(float(th), 5), escala=round(float(L), 5), ancho=[round(w0, 5), round(w12, 5)], error_mm=round(err * 1000, 2))
    print(nombre, json.dumps(r)); return r
negra = {1:(.0623,.021,.0657,-.0372),2:(.108,.0252,.1114,-.037),3:(.1513,.0284,.1548,-.0352),4:(.1914,.0311,.195,-.0346),5:(.2298,.034,.2334,-.0324),6:(.264,.037,.2678,-.0323),7:(.2972,.0395,.3011,-.0316),8:(.329,.0422,.3329,-.0307),9:(.3573,.044,.3613,-.029),10:(.3845,.0459,.3886,-.0291),11:(.41,.0477,.4141,-.0273),12:(.4354,.0498,.4393,-.0274),13:(.4573,.0524,.4617,-.027),14:(.4789,.0541,.4834,-.0279),15:(.4997,.0561,.5046,-.0272),16:(.5205,.0576,.5251,-.0256),17:(.5391,.0587,.5437,-.0251)}
roja = {1:(.0623,.0137,.0663,-.0373),3:(.145,.0212,.1489,-.0315),4:(.1809,.0257,.185,-.0291),5:(.2154,.0289,.2196,-.0274),6:(.2489,.0322,.2533,-.0256),7:(.2819,.035,.2862,-.0228),8:(.3109,.0387,.3154,-.0211),9:(.3371,.041,.3417,-.0197),10:(.3624,.0432,.3669,-.0177),11:(.3921,.0463,.3968,-.016),12:(.4148,.0484,.42,-.0153)}
ajustar('renend', negra); ajustar('logan', roja)
