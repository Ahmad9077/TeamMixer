// The «الخميس الونيس» logo. Two approved versions, both drawn in vectors and moved by a pure function of time:
// "ribbon" writes itself as one line, "wheel" spins and comes to rest upright. One of them is picked at random
// each time Setup opens. Nothing here touches the draw, its random numbers or its saved state.
(function () {
"use strict";

const ribbon = () => {
  // One ribbon writes both words. Everything below is a pure function of t (seconds).
  var A = {S:[{i:"a-alef1",h:"M13.9 -176.8L",z:[[0,0]],u:[-0.0781,0.9969],n:177.3,a:0,b:0.141,o:9,t:[0,4,9,16,24,35,48,65,87,114,137,154,164,170,175,177.3]},{i:"a-word1",h:"M-825.3 27.9C-826.6 25.1 -828.3 22.4 -830.4 19.9C-836.2 13.1 -844.5 8.9 -853.4 8.2C-862.3 7.5 -871.1 10.4 -878 16.2C-884.8 22 -889 30.3 -889.7 39.2L-891.8 66.2C-894.2 97.4 -886.6 128.6 -870.1 155.3C-853.5 181.9 -828.9 202.5 -799.8 214.1C-770.7 225.7 -738.6 227.7 -708.3 219.8C-480 160.4 -316.9 128.1 -84.4 87.9C-72 85.8 -59.2 87.5 -47.7 92.8C-36.2 98.1 -26.7 106.8 -20.3 117.7C-14 128.6 -11.1 141.2 -12.1 153.8L",z:[[-25.9,330.4]],u:[-0.0781,0.9969],n:4474.1,a:0.153,b:1.475,o:11,t:[0,5,12,22,38,61,96,132,155,171,186,201,216,234,258,284,304,321,338,359,391,427,462,491,675,713,751,789,816,834,850,865,881,897,912,928,943,959,974,990,1006,1021,1037,1052,1068,1083,1384,1419,1556,1571,1585,1601,1623,1656,1704,1724,1738,1753,1906,1921,1936,1953,1980,2021,2041,2056,2070,2221,2235,2250,2268,2294,2335,2356,2371,2385,2538,2552,2567,2585,2613,2672,2859,2880,2899,2918,2936,2955,2974,2992,3011,3030,3048,3067,3086,3110,3141,3163,3183,3204,3225,3253,3289,3321,3352,3384,3416,3447,3479,3510,3544,3594,3646,3699,3752,3804,3857,3909,3962,4015,4068,4122,4172,4204,4229,4253,4278,4311,4364,4416,4447,4462,4470,4474.1]},{i:"a-lamwaw",h:"M-84.5 163.7L-95.6 305.3C-96.2 313.4 -99.8 320.9 -105.6 326.6C-111.4 332.3 -119 335.7 -127.1 336.1L-208 340.6C-218.7 341.2 -229.3 338.1 -238 331.7C-246.6 325.3 -252.7 316.1 -255.3 305.7C-257.8 295.3 -256.7 284.3 -252 274.7C-247.4 265 -239.5 257.3 -229.7 252.9C-219.9 248.4 -208.9 247.5 -198.6 250.3C-188.2 253.1 -179.2 259.4 -173 268.2C-166.8 277 -163.9 287.6 -164.8 298.3C-165.6 309.4 -170.5 319.8 -178.4 327.6C-186.4 335.4 -196.9 340 -208 340.6C-196.9 340 -186.4 335.4 -178.4 327.6C-170.5 319.8 -165.6 309.4 -164.8 298.3L-167.9 338.4C-167.9 338.4 -167.9 338.4 -167.9 338.4L-129.6 336.2C-136 336.6 -142.4 335.1 -147.9 332C-153.5 328.9 -158.1 324.2 -161.1 318.6C-164.1 312.9 -165.4 306.6 -164.9 300.2C-165.4 306.6 -164.1 312.9 -161.1 318.6C-158.1 324.2 -153.5 328.9 -147.9 332C-142.4 335.1 -136 336.6 -129.6 336.2L-139.4 336.8C-146.7 337.2 -153.8 340.1 -159.4 344.9C-165 349.8 -168.8 356.3 -170.3 363.6C-168.8 356.3 -165 349.8 -159.4 344.9C-153.8 340.1 -146.7 337.2 -139.4 336.8L-167.9 338.4L-169.3 356.3C-170.4 370.8 -176.8 384.4 -187.2 394.5C-197.6 404.7 -211.3 410.7 -225.8 411.6L",z:[[-239.7,412.3]],u:[-0.9984,0.0558],n:1063.6,a:1.487,b:1.867,o:10,t:[0,5,11,22,37,59,92,127,149,165,181,202,237,268,287,303,319,334,350,365,381,396,412,427,443,458,474,489,957,974,991,1006,1018,1029,1038,1045,1052,1057,1061,1063.6]},{i:"a-word2",h:"M-335.4 265.8L-339.6 318.9C-340.2 327 -343.8 334.6 -349.6 340.3C-355.4 345.9 -363 349.3 -371.1 349.7L-376.2 350C-382.6 350.4 -389 348.9 -394.5 345.8C-400.1 342.7 -404.7 338 -407.7 332.4C-410.7 326.7 -412 320.3 -411.5 314L-408 269.8L-411.4 312.1L-412.2 323C-412.8 331.1 -416.4 338.6 -422.2 344.3C-428 350 -435.6 353.4 -443.7 353.8L-376.2 350L-443.7 353.8L-448.8 354.1C-455.2 354.5 -461.6 353 -467.1 349.8C-472.7 346.7 -477.3 342.1 -480.3 336.4C-483.3 330.8 -484.6 324.4 -484.1 318L-481.6 285.9L-484 316.2L-484.8 327C-485.4 335.1 -489 342.7 -494.8 348.4C-500.6 354 -508.2 357.4 -516.3 357.9L-448.8 354.1L-516.3 357.9L-517.5 357.9C-523.9 358.3 -530.3 356.8 -535.8 353.7C-541.4 350.6 -546 345.9 -549 340.3C-552 334.6 -553.3 328.2 -552.8 321.9L-550.3 289.8L-552.7 320L-553.5 330.9C-554.1 339 -557.7 346.5 -563.5 352.2C-569.3 357.9 -576.9 361.3 -585 361.7L-517.5 357.9L-585 361.7L-586.2 361.8C-592.6 362.1 -599 360.7 -604.5 357.5C-610.1 354.4 -614.7 349.7 -617.7 344.1C-620.7 338.5 -622 332.1 -621.5 325.7L-619 293.6L-624.5 363.9L-586.2 361.8L-595.3 362.3C-603.3 362.7 -611 366.1 -616.8 371.8C-622.6 377.4 -626.1 385 -626.8 393.1L-624.5 363.9L-626.8 393.1L-628.2 410.7C-629.8 431.7 -639.7 451.2 -655.7 464.9C-671.7 478.6 -692.5 485.4 -713.5 483.7C-734.5 482.1 -754 472.1 -767.7 456.1C-781.4 440.1 -788.1 419.3 -786.5 398.3L-784.4 371.4C-783.7 362.4 -786.6 353.6 -792.4 346.8C-798.2 340 -806.5 335.8 -815.4 335.1C-824.3 334.4 -833.1 337.3 -839.9 343.1C-846.8 348.9 -851 357.2 -851.7 366.1L-853.8 393.1C-856.1 423.1 -849.2 453.2 -833.8 479.2C-818.5 505.2 -795.5 525.8 -768.1 538.3C-740.6 550.8 -710 554.5 -680.3 548.9C-469.7 509.5 ",z:[[-322.5,499],[-119.9,487.7]],u:[0.9984,-0.0558],n:2654.8,a:1.879,b:2.72,o:14,t:[0,5,12,22,36,50,64,77,91,106,121,135,151,170,200,247,273,288,303,456,470,485,501,524,562,590,606,620,770,784,799,815,837,873,903,919,934,1086,1100,1115,1131,1154,1196,1403,1426,1445,1463,1482,1500,1519,1538,1556,1575,1593,1612,1630,1651,1680,1706,1727,1747,1767,1790,1824,1857,1889,1920,1952,1983,2015,2046,2078,2122,2173,2225,2276,2327,2378,2429,2481,2533,2586,2622,2640,2650,2654.8]}],cut:[3186.4,36],dP:"M-58.1 -172.7L-69.7 -25.2C-70.3 -17.1 -73.9 -9.5 -79.7 -3.8C-85.5 1.8 -93.1 5.2 -101.2 5.7L-104 5.8C-108.6 6.1 -113.2 5.4 -117.5 3.8C-121.8 2.2 -125.8 -0.3 -129.1 -3.5C-170.9 -43.6 -171.6 -82.3 -231.7 -67C-189.8 -77.7 -176.8 -62.1 -158.5 -38C-154.1 -32.2 -152 -25 -152.5 -17.7C-153 -10.5 -156.2 -3.6 -161.4 1.5C-166.6 6.6 -173.5 9.7 -180.8 10.1L-105.5 5.9L-180.8 10.1L-334 18.7C-345.7 19.3 -357.1 15.3 -365.8 7.5C-374.5 -0.2 -379.7 -11.2 -380.4 -22.8C-381 -34.5 -377 -45.9 -369.3 -54.6C-361.5 -63.3 -350.6 -68.5 -338.9 -69.2C-327.3 -69.8 -315.8 -65.8 -307.1 -58.1C-298.4 -50.3 -293.2 -39.4 -292.5 -27.7C-291.9 -16.1 -295.9 -4.6 -303.7 4.1C-311.4 12.8 -322.3 18 -334 18.7L-257.3 14.4C-263.7 14.7 -270.1 13.3 -275.6 10.1C-281.2 7 -285.8 2.3 -288.8 -3.3C-291.8 -9 -293.1 -15.4 -292.6 -21.7C-293.1 -15.4 -291.8 -9 -288.8 -3.3C-285.8 2.3 -281.2 7 -275.6 10.1C-270.1 13.3 -263.7 14.7 -257.3 14.4L-334 18.7L-410.7 23C-404.3 22.6 -398.1 20.4 -392.9 16.7C-387.8 12.9 -383.7 7.8 -381.4 1.8C-379 -4.1 -378.4 -10.6 -379.6 -16.9C-378.4 -10.6 -379 -4.1 -381.4 1.8C-383.7 7.8 -387.8 12.9 -392.9 16.7C-398.1 20.4 -404.3 22.6 -410.7 23L-414.2 23.2C-420.6 23.5 -427 22 -432.5 18.9C-438.1 15.8 -442.7 11.1 -445.7 5.5C-448.7 -0.2 -450 -6.5 -449.5 -12.9L-446 -57.1L-449.4 -14.8L-450.2 -3.9C-450.8 4.2 -454.4 11.8 -460.2 17.4C-466 23.1 -473.6 26.5 -481.7 26.9L-414.2 23.2L-481.7 26.9L-486.8 27.2C-493.2 27.6 -499.6 26.1 -505.1 23C-510.7 19.8 -515.3 15.2 -518.3 9.5C-521.3 3.9 -522.6 -2.5 -522.1 -8.8L-519.6 -41L-522 -10.7L-522.8 0.2C-523.4 8.2 -527 15.8 -532.8 21.5C-538.6 27.2 -546.2 30.5 -554.3 31L-486.8 27.2L-554.3 31L-555.5 31.1C-561.9 31.4 -568.3 29.9 -573.8 26.8C-579.4 23.7 -584 19 -587 13.4C-590 7.7 -591.3 1.4 -590.8 -5L-588.3 -37.1L-590.7 -6.9L-591.5 4C-592.1 12.1 -595.7 19.7 -601.5 25.3C-607.3 31 -614.9 34.4 -623 34.8L-555.5 31.1L-623 34.8L-624.2 34.9C-630.6 35.3 -637 33.8 -642.5 30.6C-648.1 27.5 -652.7 22.9 -655.7 17.2C-658.7 11.6 -660 5.2 -659.5 -1.2L-657 -33.3L-662.5 37L-624.2 34.9L-633.3 35.4C-641.4 35.9 -649 39.2 -654.8 44.9C-660.6 50.6 -664.2 58.2 -664.8 66.2L-662.5 37L-664.8 66.2L-666.2 83.9C-667.8 104.9 -677.7 124.4 -693.7 138C-709.8 151.7 -730.5 158.5 -751.5 156.8C-772.5 155.2 -792 145.3 -805.7 129.3C-819.4 113.3 -826.1 92.5 -824.5 71.5L-822.4 44.5C-821.7 35.6 -824.6 26.7 -830.4 19.9C-836.2 13.1 -844.5 8.9 -853.4 8.2C-862.3 7.5 -871.1 10.4 -878 16.2C-880.4 18.3 -882.5 20.7 -884.2 23.3",dL:"M-335.4 265.8L-339.6 318.9C-340.2 327 -343.8 334.6 -349.6 340.3C-355.4 345.9 -363 349.3 -371.1 349.7L-376.2 350C-382.6 350.4 -389 348.9 -394.5 345.8C-400.1 342.7 -404.7 338 -407.7 332.4C-410.7 326.7 -412 320.3 -411.5 314L-408 269.8L-411.4 312.1L-412.2 323C-412.8 331.1 -416.4 338.6 -422.2 344.3C-428 350 -435.6 353.4 -443.7 353.8L-376.2 350L-443.7 353.8L-448.8 354.1C-455.2 354.5 -461.6 353 -467.1 349.8C-472.7 346.7 -477.3 342.1 -480.3 336.4C-483.3 330.8 -484.6 324.4 -484.1 318L-481.6 285.9L-484 316.2L-484.8 327C-485.4 335.1 -489 342.7 -494.8 348.4C-500.6 354 -508.2 357.4 -516.3 357.9L-448.8 354.1L-516.3 357.9L-517.5 357.9C-523.9 358.3 -530.3 356.8 -535.8 353.7C-541.4 350.6 -546 345.9 -549 340.3C-552 334.6 -553.3 328.2 -552.8 321.9L-550.3 289.8L-552.7 320L-553.5 330.9C-554.1 339 -557.7 346.5 -563.5 352.2C-569.3 357.9 -576.9 361.3 -585 361.7L-517.5 357.9L-585 361.7L-586.2 361.8C-592.6 362.1 -599 360.7 -604.5 357.5C-610.1 354.4 -614.7 349.7 -617.7 344.1C-620.7 338.5 -622 332.1 -621.5 325.7L-619 293.6L-624.5 363.9L-586.2 361.8L-595.3 362.3C-603.3 362.7 -611 366.1 -616.8 371.8C-622.6 377.4 -626.1 385 -626.8 393.1L-624.5 363.9L-626.8 393.1L-628.2 410.7C-629.8 431.7 -639.7 451.2 -655.7 464.9C-671.7 478.6 -692.5 485.4 -713.5 483.7C-734.5 482.1 -754 472.1 -767.7 456.1C-781.4 440.1 -788.1 419.3 -786.5 398.3L-784.4 371.4C-783.7 362.4 -786.6 353.6 -792.4 346.8C-798.2 340 -806.5 335.8 -815.4 335.1C-818.4 334.9 -821.4 335 -824.3 335.6",dS:"M-785.2 381.4L-784.4 371.4C-783.7 362.4 -786.6 353.6 -792.4 346.8C-798.2 340 -806.5 335.8 -815.4 335.1C-824.3 334.4 -833.1 337.3 -839.9 343.1C-846.8 348.9 -851 357.2 -851.7 366.1L-853.8 393.1C-856.1 423.1 -849.2 453.2 -833.8 479.2C-818.5 505.2 -795.5 525.8 -768.1 538.3C-740.6 550.8 -710 554.5 -680.3 548.9C-469.7 509.5 -322.5 499 -119.9 487.7",B:[[150,-850.1,0,0.3421],[-850.1,0,0.3421,0.1938],[0,-786.7,0.5359,0.2691],[-786.7,68.6,0.805,0.195]],ax:[0.9969,0.0781],band:125,D:[[-215.3,-123.2,0.371,0.128],[-421.1,79.4,0.75,0.193],[-477.1,82.3,0.82,0.212],[-334.7,190.1,1.979,0.645],[-383.1,386.7,2.091,0.656],[-439.1,389.6,2.161,0.675]]};
  var DUR = 3, LOOP = 7.5, OM = 19, DAMP = 10, W = 44, R = 23;
  var $ = function (i) { return document.getElementById(i) };
  var S = A.S, dots = A.D.map(function (d, i) { return { x: d[0], y: d[1], t: d[2], e: $('a-dot' + i) } });
  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v }
  function smooth(v) { v = clamp(v); return v * v * (3 - 2 * v) }
  function set(e, o) { for (var k in o) e.setAttribute(k, o[k]) }
  function show(e, on) { if (on) e.removeAttribute('display'); else e.setAttribute('display', 'none') }
  function op(e, o) { show(e, o > .003); e.setAttribute('opacity', o.toFixed(3)) }

  // how far the pen is along stroke s at time t (table of the hand's own speed)
  function along(s, t) {
    var n = s.t.length - 1, p = (t - s.a) / (s.b - s.a) * n, i;
    if (p <= 0) return 0;
    if (p >= n) return s.n;
    i = Math.floor(p); return s.t[i] + (s.t[i + 1] - s.t[i]) * (p - i);
  }
  // the resting path of stroke s with its end pushed e units along its own direction
  function path(s, e) { return s.h + s.z.map(function (p) { return (p[0] + s.u[0] * e).toFixed(2) + ' ' + (p[1] + s.u[1] * e).toFixed(2) }).join(' ') }
  // draw element e up to length len; w = pen pressure at the first touch
  function ink(e, len, w) { show(e, len > 0); if (len > 0) set(e, { 'stroke-dasharray': len.toFixed(1) + ' 9999', 'stroke-width': w.toFixed(2) }) }
  function whole(e, d) { show(e, true); e.removeAttribute('stroke-dasharray'); set(e, { 'stroke-width': W, d: d }) }

  function dot(k, x, y, s, q) {                           // q > 0 squashes, q < 0 stretches
    show(k.e, s > .02);
    k.e.setAttribute('transform', 'translate(' + x.toFixed(2) + ' ' + y.toFixed(2) + ') scale(' + (s * (1 + q)).toFixed(4) + ' ' + (s * (1 - q)).toFixed(4) + ')');
  }

  function press(u) { return W * (u > 0 ? 1 - Math.pow(1 - clamp(u / .06), 3) : 0) }

  function intro(t) {
    show($('a-light0'), false); show($('a-light1'), false);
    S.forEach(function (s, k) {
      var len = along(s, t), w = t - s.b, e = $(k === 1 ? 'a-teal' : s.i);
      if (k === 1) { if (w < 0) ink($('a-petrol'), Math.min(len, A.cut[0] + A.cut[1]), press(t - s.a)); else whole($('a-petrol'), A.dP) }
      if (w < 0) {
        set(e, { d: path(s, 0) });
        if (k === 1) ink(e, len > A.cut[0] - A.cut[1] ? len - A.cut[0] + A.cut[1] + 1 : 0, W); else ink(e, len, press(t - s.a));
      } else whole(e, path(s, s.o * Math.exp(-DAMP * w) * Math.sin(OM * w) * smooth((DUR - t) / .12)));
    });
    // the second word waits as a pale tone until the ribbon has gone over it
    var done = smooth((t - S[3].b + .1) / .25);
    op($('a-pale'), 0);
    if (t < .7) show($('a-pale'), false);
    else $('a-pale-w').setAttribute('stroke-opacity', smooth((t - .72) / .34).toFixed(3));
    dots.forEach(function (k, i) {
      var u = t - k.t, g = i > 2 && $('a-pale-' + i);
      if (g) g.setAttribute('fill-opacity', (smooth((t - .78) / .32) * (1 - smooth((u - .03) / .12))).toFixed(3));
      if (u <= 0) return dot(k, 0, 0, 0, 0);
      var y, q, s, e, v;
      if (i === 0) {                                      // خ: falls from the air, two bounces
        var h = 62, f = .19, G = 2 * h / f / f;
        s = smooth(u / .1);
        if (u < f) { y = -h + G * u * u / 2; q = -.1 * u / f }
        else {
          v = u - f; var b1 = .19, b2 = .1;
          y = v < b1 ? -G * v * (b1 - v) / 2 * .5 : v < b1 + b2 ? -G * (v - b1) * (b1 + b2 - v) / 2 * .4 : 0;
          q = .14 * Math.exp(-v * 13) * Math.cos(v * 26); y += R * Math.max(q, 0) * .9;
        }
      } else {                                            // the others swell out of clear space and drop the last bit
        e = Math.exp(-13 * u);
        s = 1 - e * (Math.cos(16 * u) + .81 * Math.sin(16 * u));
        v = 1 - Math.exp(-10 * u) * (Math.cos(17 * u) + 10 / 17 * Math.sin(17 * u));
        y = (i === 3 ? -13 : -17) * (1 - v);
        q = -.09 * Math.exp(-10 * u) * Math.sin(17 * u);
      }
      v = smooth((DUR - t) / .15); 
      dot(k, k.x, k.y + y * v, 1 + (s - 1) * (u > .3 ? v : 1), q * v);
    });
  }

  // --- idle: a soft light goes once along the whole line, right to left over the letters and back along the sweeps; each dot answers with one hop
  var L0 = 2.9, LEN = 1.7;
  [path(S[0], 0), A.dP, path(S[1], 0), path(S[2], 0), A.dL, A.dS].forEach(function (d, i) { $('a-l' + i).setAttribute('d', d) });
  function hop(u) {                                       // one hop and a small echo; [height 0..1, squash]
    if (u < 0 || u > .75) return [0, 0];
    var a = .34, b = .18, y = 0, q = 0, z;
    if (u < a) y = 4 * (u / a) * (1 - u / a);
    else if (u < a + b) { z = (u - a) / b; y = .16 * 4 * z * (1 - z) }
    if (u > a) q = .08 * Math.exp(-(u - a) * 14) * Math.cos((u - a) * 24) * smooth((.75 - u) / .15);
    return [y, q];
  }
  var HOP = [-15, 6, 6, -6, 6, 6];                        // away from the letter: up for the dots above, down for the ones below

  function idle(u) {
    show($('a-pale'), false);
    whole($('a-petrol'), A.dP);
    S.forEach(function (s, k) { whole($(k === 1 ? 'a-teal' : s.i), path(s, 0)) });
    var h = (u - L0) / LEN, on = h > 0 && h < 1;
    show($('a-light0'), on); show($('a-light1'), on);
    if (on) A.B.forEach(function (l, i) {
      // band centre on this leg; it runs on past both ends, so neighbours meet at the turns with equal light
      var c = l[0] + (l[1] - l[0]) * (h - l[2]) / l[3], x = A.ax;
      set($('a-g' + i), { x1: ((c - A.band) * x[0]).toFixed(1), y1: ((c - A.band) * x[1]).toFixed(1), x2: ((c + A.band) * x[0]).toFixed(1), y2: ((c + A.band) * x[1]).toFixed(1) });
    });
    dots.forEach(function (k, i) {
      var p = hop(u - L0 - A.D[i][3] * LEN + .05);
      dot(k, k.x, k.y + p[0] * HOP[i], 1, p[1]);
    });
  }

  return { intro: DUR, loop: LOOP, seek: function (t) { if (t < DUR) intro(t); else idle((t - DUR) % LOOP) } };
};
ribbon.art = `<svg viewBox="-920.2 -192.8 962.1 737.8" overflow="visible" role="img" aria-label="الخميس الونيس"><defs><clipPath id="a-clipP"><path d="M-826 -356.9L473.2 -429.5L371.6 866.5L-927.5 939.2Z"/></clipPath><clipPath id="a-clipT"><path clip-rule="evenodd" d="M-1300 -500H400V1200H-1300ZM-847.4 -67.8L-767.6 -72.3L-780.1 87.2L-859.9 91.7Z"/></clipPath><clipPath id="a-clipL"><path d="M-786.8 -30L512.4 -102.7L410.8 1193.3L-888.3 1266Z"/></clipPath><clipPath id="a-clipS"><path clip-rule="evenodd" d="M-1300 -500H400V1200H-1300ZM-809.4 259.1L-729.6 254.6L-742.1 414.1L-821.9 418.6Z"/></clipPath><linearGradient id="a-g0" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#79bfc1" stop-opacity="0"/><stop offset="0.125" stop-color="#79bfc1" stop-opacity="0.067"/><stop offset="0.25" stop-color="#79bfc1" stop-opacity="0.23"/><stop offset="0.375" stop-color="#79bfc1" stop-opacity="0.393"/><stop offset="0.5" stop-color="#79bfc1" stop-opacity="0.46"/><stop offset="0.625" stop-color="#79bfc1" stop-opacity="0.393"/><stop offset="0.75" stop-color="#79bfc1" stop-opacity="0.23"/><stop offset="0.875" stop-color="#79bfc1" stop-opacity="0.067"/><stop offset="1" stop-color="#79bfc1" stop-opacity="0"/></linearGradient><linearGradient id="a-g1" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.125" stop-color="#fff" stop-opacity="0.053"/><stop offset="0.25" stop-color="#fff" stop-opacity="0.18"/><stop offset="0.375" stop-color="#fff" stop-opacity="0.307"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.36"/><stop offset="0.625" stop-color="#fff" stop-opacity="0.307"/><stop offset="0.75" stop-color="#fff" stop-opacity="0.18"/><stop offset="0.875" stop-color="#fff" stop-opacity="0.053"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="a-g2" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.125" stop-color="#fff" stop-opacity="0.053"/><stop offset="0.25" stop-color="#fff" stop-opacity="0.18"/><stop offset="0.375" stop-color="#fff" stop-opacity="0.307"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.36"/><stop offset="0.625" stop-color="#fff" stop-opacity="0.307"/><stop offset="0.75" stop-color="#fff" stop-opacity="0.18"/><stop offset="0.875" stop-color="#fff" stop-opacity="0.053"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="a-g3" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.125" stop-color="#fff" stop-opacity="0.053"/><stop offset="0.25" stop-color="#fff" stop-opacity="0.18"/><stop offset="0.375" stop-color="#fff" stop-opacity="0.307"/><stop offset="0.5" stop-color="#fff" stop-opacity="0.36"/><stop offset="0.625" stop-color="#fff" stop-opacity="0.307"/><stop offset="0.75" stop-color="#fff" stop-opacity="0.18"/><stop offset="0.875" stop-color="#fff" stop-opacity="0.053"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g id="a-pale" display="none"><g transform="scale(1 0.94)"><path id="a-pale-w" d="M-12.2 155.7L-25.9 330.4M-84.5 163.7L-95.6 305.3C-96.2 313.4 -99.8 320.9 -105.6 326.6C-111.4 332.3 -119 335.7 -127.1 336.1L-208 340.6C-218.7 341.2 -229.3 338.1 -238 331.7C-246.6 325.3 -252.7 316.1 -255.3 305.7C-257.8 295.3 -256.7 284.3 -252 274.7C-247.4 265 -239.5 257.3 -229.7 252.9C-219.9 248.4 -208.9 247.5 -198.6 250.3C-188.2 253.1 -179.2 259.4 -173 268.2C-166.8 277 -163.9 287.6 -164.8 298.3C-165.6 309.4 -170.5 319.8 -178.4 327.6C-186.4 335.4 -196.9 340 -208 340.6C-196.9 340 -186.4 335.4 -178.4 327.6C-170.5 319.8 -165.6 309.4 -164.8 298.3L-167.9 338.4C-167.9 338.4 -167.9 338.4 -167.9 338.4L-129.6 336.2C-136 336.6 -142.4 335.1 -147.9 332C-153.5 328.9 -158.1 324.2 -161.1 318.6C-164.1 312.9 -165.4 306.6 -164.9 300.2C-165.4 306.6 -164.1 312.9 -161.1 318.6C-158.1 324.2 -153.5 328.9 -147.9 332C-142.4 335.1 -136 336.6 -129.6 336.2L-139.4 336.8C-146.7 337.2 -153.8 340.1 -159.4 344.9C-165 349.8 -168.8 356.3 -170.3 363.6C-168.8 356.3 -165 349.8 -159.4 344.9C-153.8 340.1 -146.7 337.2 -139.4 336.8L-167.9 338.4L-169.3 356.3C-170.4 370.8 -176.8 384.4 -187.2 394.5C-197.6 404.7 -211.3 410.7 -225.8 411.6L-239.7 412.3M-335.4 265.8L-339.6 318.9C-340.2 327 -343.8 334.6 -349.6 340.3C-355.4 345.9 -363 349.3 -371.1 349.7L-376.2 350C-382.6 350.4 -389 348.9 -394.5 345.8C-400.1 342.7 -404.7 338 -407.7 332.4C-410.7 326.7 -412 320.3 -411.5 314L-408 269.8L-411.4 312.1L-412.2 323C-412.8 331.1 -416.4 338.6 -422.2 344.3C-428 350 -435.6 353.4 -443.7 353.8L-376.2 350L-443.7 353.8L-448.8 354.1C-455.2 354.5 -461.6 353 -467.1 349.8C-472.7 346.7 -477.3 342.1 -480.3 336.4C-483.3 330.8 -484.6 324.4 -484.1 318L-481.6 285.9L-484 316.2L-484.8 327C-485.4 335.1 -489 342.7 -494.8 348.4C-500.6 354 -508.2 357.4 -516.3 357.9L-448.8 354.1L-516.3 357.9L-517.5 357.9C-523.9 358.3 -530.3 356.8 -535.8 353.7C-541.4 350.6 -546 345.9 -549 340.3C-552 334.6 -553.3 328.2 -552.8 321.9L-550.3 289.8L-552.7 320L-553.5 330.9C-554.1 339 -557.7 346.5 -563.5 352.2C-569.3 357.9 -576.9 361.3 -585 361.7L-517.5 357.9L-585 361.7L-586.2 361.8C-592.6 362.1 -599 360.7 -604.5 357.5C-610.1 354.4 -614.7 349.7 -617.7 344.1C-620.7 338.5 -622 332.1 -621.5 325.7L-619 293.6L-624.5 363.9L-586.2 361.8L-595.3 362.3C-603.3 362.7 -611 366.1 -616.8 371.8C-622.6 377.4 -626.1 385 -626.8 393.1L-624.5 363.9L-626.8 393.1L-628.2 410.7C-629.8 431.7 -639.7 451.2 -655.7 464.9C-671.7 478.6 -692.5 485.4 -713.5 483.7C-734.5 482.1 -754 472.1 -767.7 456.1C-781.4 440.1 -788.1 419.3 -786.5 398.3" fill="none" stroke="#79bfc1" stroke-width="43" stroke-linecap="round" stroke-linejoin="round"/></g><circle id="a-pale-3" cx="-334.7" cy="190.1" r="22.5" fill="#79bfc1"/><circle id="a-pale-4" cx="-383.1" cy="386.7" r="22.5" fill="#79bfc1"/><circle id="a-pale-5" cx="-439.1" cy="389.6" r="22.5" fill="#79bfc1"/></g><g transform="scale(1 0.94)" fill="none" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"><path id="a-alef1" stroke="#0c465c" d="M13.9 -176.8L0 0"/><path id="a-petrol" stroke="#0c465c" clip-path="url(#a-clipP)" d="M-58.1 -172.7L-69.7 -25.2C-70.3 -17.1 -73.9 -9.5 -79.7 -3.8C-85.5 1.8 -93.1 5.2 -101.2 5.7L-104 5.8C-108.6 6.1 -113.2 5.4 -117.5 3.8C-121.8 2.2 -125.8 -0.3 -129.1 -3.5C-170.9 -43.6 -171.6 -82.3 -231.7 -67C-189.8 -77.7 -176.8 -62.1 -158.5 -38C-154.1 -32.2 -152 -25 -152.5 -17.7C-153 -10.5 -156.2 -3.6 -161.4 1.5C-166.6 6.6 -173.5 9.7 -180.8 10.1L-105.5 5.9L-180.8 10.1L-334 18.7C-345.7 19.3 -357.1 15.3 -365.8 7.5C-374.5 -0.2 -379.7 -11.2 -380.4 -22.8C-381 -34.5 -377 -45.9 -369.3 -54.6C-361.5 -63.3 -350.6 -68.5 -338.9 -69.2C-327.3 -69.8 -315.8 -65.8 -307.1 -58.1C-298.4 -50.3 -293.2 -39.4 -292.5 -27.7C-291.9 -16.1 -295.9 -4.6 -303.7 4.1C-311.4 12.8 -322.3 18 -334 18.7L-257.3 14.4C-263.7 14.7 -270.1 13.3 -275.6 10.1C-281.2 7 -285.8 2.3 -288.8 -3.3C-291.8 -9 -293.1 -15.4 -292.6 -21.7C-293.1 -15.4 -291.8 -9 -288.8 -3.3C-285.8 2.3 -281.2 7 -275.6 10.1C-270.1 13.3 -263.7 14.7 -257.3 14.4L-334 18.7L-410.7 23C-404.3 22.6 -398.1 20.4 -392.9 16.7C-387.8 12.9 -383.7 7.8 -381.4 1.8C-379 -4.1 -378.4 -10.6 -379.6 -16.9C-378.4 -10.6 -379 -4.1 -381.4 1.8C-383.7 7.8 -387.8 12.9 -392.9 16.7C-398.1 20.4 -404.3 22.6 -410.7 23L-414.2 23.2C-420.6 23.5 -427 22 -432.5 18.9C-438.1 15.8 -442.7 11.1 -445.7 5.5C-448.7 -0.2 -450 -6.5 -449.5 -12.9L-446 -57.1L-449.4 -14.8L-450.2 -3.9C-450.8 4.2 -454.4 11.8 -460.2 17.4C-466 23.1 -473.6 26.5 -481.7 26.9L-414.2 23.2L-481.7 26.9L-486.8 27.2C-493.2 27.6 -499.6 26.1 -505.1 23C-510.7 19.8 -515.3 15.2 -518.3 9.5C-521.3 3.9 -522.6 -2.5 -522.1 -8.8L-519.6 -41L-522 -10.7L-522.8 0.2C-523.4 8.2 -527 15.8 -532.8 21.5C-538.6 27.2 -546.2 30.5 -554.3 31L-486.8 27.2L-554.3 31L-555.5 31.1C-561.9 31.4 -568.3 29.9 -573.8 26.8C-579.4 23.7 -584 19 -587 13.4C-590 7.7 -591.3 1.4 -590.8 -5L-588.3 -37.1L-590.7 -6.9L-591.5 4C-592.1 12.1 -595.7 19.7 -601.5 25.3C-607.3 31 -614.9 34.4 -623 34.8L-555.5 31.1L-623 34.8L-624.2 34.9C-630.6 35.3 -637 33.8 -642.5 30.6C-648.1 27.5 -652.7 22.9 -655.7 17.2C-658.7 11.6 -660 5.2 -659.5 -1.2L-657 -33.3L-662.5 37L-624.2 34.9L-633.3 35.4C-641.4 35.9 -649 39.2 -654.8 44.9C-660.6 50.6 -664.2 58.2 -664.8 66.2L-662.5 37L-664.8 66.2L-666.2 83.9C-667.8 104.9 -677.7 124.4 -693.7 138C-709.8 151.7 -730.5 158.5 -751.5 156.8C-772.5 155.2 -792 145.3 -805.7 129.3C-819.4 113.3 -826.1 92.5 -824.5 71.5L-822.4 44.5C-821.7 35.6 -824.6 26.7 -830.4 19.9C-836.2 13.1 -844.5 8.9 -853.4 8.2C-862.3 7.5 -871.1 10.4 -878 16.2C-880.4 18.3 -882.5 20.7 -884.2 23.3"/><g id="a-light0" stroke="url(#a-g0)" display="none"><path id="a-l0"/><path id="a-l1" clip-path="url(#a-clipP)"/></g><path id="a-teal" stroke="#4fa3a7" clip-path="url(#a-clipT)" d="M-825.3 27.9C-826.6 25.1 -828.3 22.4 -830.4 19.9C-836.2 13.1 -844.5 8.9 -853.4 8.2C-862.3 7.5 -871.1 10.4 -878 16.2C-884.8 22 -889 30.3 -889.7 39.2L-891.8 66.2C-894.2 97.4 -886.6 128.6 -870.1 155.3C-853.5 181.9 -828.9 202.5 -799.8 214.1C-770.7 225.7 -738.6 227.7 -708.3 219.8C-480 160.4 -316.9 128.1 -84.4 87.9C-72 85.8 -59.2 87.5 -47.7 92.8C-36.2 98.1 -26.7 106.8 -20.3 117.7C-14 128.6 -11.1 141.2 -12.1 153.8L-25.9 330.4"/><path id="a-lamwaw" stroke="#4fa3a7" d="M-84.5 163.7L-95.6 305.3C-96.2 313.4 -99.8 320.9 -105.6 326.6C-111.4 332.3 -119 335.7 -127.1 336.1L-208 340.6C-218.7 341.2 -229.3 338.1 -238 331.7C-246.6 325.3 -252.7 316.1 -255.3 305.7C-257.8 295.3 -256.7 284.3 -252 274.7C-247.4 265 -239.5 257.3 -229.7 252.9C-219.9 248.4 -208.9 247.5 -198.6 250.3C-188.2 253.1 -179.2 259.4 -173 268.2C-166.8 277 -163.9 287.6 -164.8 298.3C-165.6 309.4 -170.5 319.8 -178.4 327.6C-186.4 335.4 -196.9 340 -208 340.6C-196.9 340 -186.4 335.4 -178.4 327.6C-170.5 319.8 -165.6 309.4 -164.8 298.3L-167.9 338.4C-167.9 338.4 -167.9 338.4 -167.9 338.4L-129.6 336.2C-136 336.6 -142.4 335.1 -147.9 332C-153.5 328.9 -158.1 324.2 -161.1 318.6C-164.1 312.9 -165.4 306.6 -164.9 300.2C-165.4 306.6 -164.1 312.9 -161.1 318.6C-158.1 324.2 -153.5 328.9 -147.9 332C-142.4 335.1 -136 336.6 -129.6 336.2L-139.4 336.8C-146.7 337.2 -153.8 340.1 -159.4 344.9C-165 349.8 -168.8 356.3 -170.3 363.6C-168.8 356.3 -165 349.8 -159.4 344.9C-153.8 340.1 -146.7 337.2 -139.4 336.8L-167.9 338.4L-169.3 356.3C-170.4 370.8 -176.8 384.4 -187.2 394.5C-197.6 404.7 -211.3 410.7 -225.8 411.6L-239.7 412.3"/><path id="a-word2" stroke="#4fa3a7" d="M-335.4 265.8L-339.6 318.9C-340.2 327 -343.8 334.6 -349.6 340.3C-355.4 345.9 -363 349.3 -371.1 349.7L-376.2 350C-382.6 350.4 -389 348.9 -394.5 345.8C-400.1 342.7 -404.7 338 -407.7 332.4C-410.7 326.7 -412 320.3 -411.5 314L-408 269.8L-411.4 312.1L-412.2 323C-412.8 331.1 -416.4 338.6 -422.2 344.3C-428 350 -435.6 353.4 -443.7 353.8L-376.2 350L-443.7 353.8L-448.8 354.1C-455.2 354.5 -461.6 353 -467.1 349.8C-472.7 346.7 -477.3 342.1 -480.3 336.4C-483.3 330.8 -484.6 324.4 -484.1 318L-481.6 285.9L-484 316.2L-484.8 327C-485.4 335.1 -489 342.7 -494.8 348.4C-500.6 354 -508.2 357.4 -516.3 357.9L-448.8 354.1L-516.3 357.9L-517.5 357.9C-523.9 358.3 -530.3 356.8 -535.8 353.7C-541.4 350.6 -546 345.9 -549 340.3C-552 334.6 -553.3 328.2 -552.8 321.9L-550.3 289.8L-552.7 320L-553.5 330.9C-554.1 339 -557.7 346.5 -563.5 352.2C-569.3 357.9 -576.9 361.3 -585 361.7L-517.5 357.9L-585 361.7L-586.2 361.8C-592.6 362.1 -599 360.7 -604.5 357.5C-610.1 354.4 -614.7 349.7 -617.7 344.1C-620.7 338.5 -622 332.1 -621.5 325.7L-619 293.6L-624.5 363.9L-586.2 361.8L-595.3 362.3C-603.3 362.7 -611 366.1 -616.8 371.8C-622.6 377.4 -626.1 385 -626.8 393.1L-624.5 363.9L-626.8 393.1L-628.2 410.7C-629.8 431.7 -639.7 451.2 -655.7 464.9C-671.7 478.6 -692.5 485.4 -713.5 483.7C-734.5 482.1 -754 472.1 -767.7 456.1C-781.4 440.1 -788.1 419.3 -786.5 398.3L-784.4 371.4C-783.7 362.4 -786.6 353.6 -792.4 346.8C-798.2 340 -806.5 335.8 -815.4 335.1C-824.3 334.4 -833.1 337.3 -839.9 343.1C-846.8 348.9 -851 357.2 -851.7 366.1L-853.8 393.1C-856.1 423.1 -849.2 453.2 -833.8 479.2C-818.5 505.2 -795.5 525.8 -768.1 538.3C-740.6 550.8 -710 554.5 -680.3 548.9C-469.7 509.5 -322.5 499 -119.9 487.7"/><g id="a-light1" display="none"><path id="a-l2" stroke="url(#a-g1)" clip-path="url(#a-clipT)"/><path id="a-l3" stroke="url(#a-g2)"/><path id="a-l4" stroke="url(#a-g2)" clip-path="url(#a-clipL)"/><path id="a-l5" stroke="url(#a-g3)" clip-path="url(#a-clipS)"/></g></g><g id="a-dots" fill="#ff8147"><circle id="a-dot0" r="23" transform="translate(-215.3 -123.2)"/><circle id="a-dot1" r="23" transform="translate(-421.1 79.4)"/><circle id="a-dot2" r="23" transform="translate(-477.1 82.3)"/><circle id="a-dot3" r="23" transform="translate(-334.7 190.1)"/><circle id="a-dot4" r="23" transform="translate(-383.1 386.7)"/><circle id="a-dot5" r="23" transform="translate(-439.1 389.6)"/></g></svg>`;

const wheel = () => {
  // The lettering is the wheel. The dot of the khah is its pointer: small pegs knock it while the wheel slows down,
  // then it drops into its place between khah and lam and the word is complete.
  const DUR=2.5, LOOP=7, STILL=DUR, HZ=600, REST=65.6, DR=30, RD=500-DR, DOT=[[194.16,-428.02],[-58,-39],[-138,-39],[61,33],[27,333],[-53,333]];
  const PEG=521, PR=9.5, STEP=15, LAST=7.5, KNOCKS=6, HOLD=545;             // peg ring, peg size, spacing, angle left at the last knock
  const NS='http://www.w3.org/2000/svg', $=i=>document.getElementById(i), rad=Math.PI/180;
  const clamp=(x,a,b)=>x<a?a:x>b?b:x, ss=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}, sss=x=>{x=clamp(x,0,1);return x*x*x*(x*(6*x-15)+10)};
  // height of the pointer that lies on a peg which is b degrees away from it
  const lift=b=>{const x=PEG*Math.sin(b*rad),d=DR+PR+1;return Math.abs(x)<d?PEG*Math.cos(b*rad)+Math.sqrt(d*d-x*x):0};
  const TURN=545, V1=256, K=3.86, KEEP=.77;                               // degrees to go, speed at the first knock, friction before it, speed kept by each knock
  const W=8.6, Z=.33;                                                    // the nest: a soft spring that catches the wheel once it is past upright
  // time of the first knock follows from the turn, the friction and the speed there
  const T1=Math.log(1+(TURN-LAST-STEP*(KNOCKS-1))*K/V1)/K;
  const knocks=[]; let caught=0, stop=0;
  function run(T,intro){
    const N=Math.round(T*HZ)+2,dt=1/HZ,F=[];
    let p=intro?-TURN:0,w=intro?V1*Math.exp(K*T1):0,S=intro?0:1,Sv=0,l=0,lv=0,s=0,sv=0,r=intro?PEG+DR+PR+1:RD,rv=0,k=intro?0:KNOCKS;
    const j=[0,0,0,0,0,0],jv=[0,0,0,0,0,0];
    for(let n=0;n<N;n++){const t=n*dt,w0=w;let hit=0;
      F.push([p,l,r,s,S,w,...j]);
      if(intro){
        const left=LAST+STEP*(KNOCKS-1-k);                                  // where the next peg meets the pointer
        const a=k==0?-K*w:p<0&&!caught?-.2*w:(caught=caught||t,-W*W*p-2*Z*W*w);
        const q=p;w+=a*dt;p+=w*dt;
        if(k<KNOCKS&&q<-left&&p>=-left){hit=w*(1-KEEP);w*=KEEP;k++;knocks.push(t)}
        if(!stop&&caught&&w<=0)stop=t;
        Sv+=(16.5*16.5*(1-S)-2*.92*16.5*Sv)*dt;S+=Sv*dt;
        // the pointer: held just above the pegs, lifted by each one, let go after the last
        const free=k==KNOCKS&&p>-LAST+4.2,goal=free?RD:HOLD,f=free?21:46,z=free?.82:.7;
        rv+=(f*f*(goal-r)-2*z*f*rv)*dt;r+=rv*dt;
        if(!free&&k>=0){const b=((p+LAST-13*Math.tanh(s/13)/r/rad)%STEP+STEP)%STEP,m=Math.max(lift(b),lift(b-STEP));
          const y=t<T1-.12?PEG+DR+PR+1:m;if(r<y){r=y;if(rv<0)rv=0}}
      }else{
        const u=t-3.1,A=4,R=.5,wi=5.2,zi=.6,wd=wi*Math.sqrt(1-zi*zi),pp=p;
        if(u<=0)p=0;else if(u<R)p=A*sss(u/R);else{const v=u-R;p=A*Math.exp(-zi*wi*v)*(Math.cos(wd*v)+zi*wi/wd*Math.sin(wd*v))}
        w=(p-pp)/dt;
      }
      // follow-through: the lower word and the dots answer every knock a moment later
      const imp=6.5*Math.sqrt(hit), acc=intro?(k<KNOCKS?0:(w-w0+hit)/dt*.8):(w-w0)/dt;
      lv+=(-(30*30)*l-2*.34*30*lv-(intro?acc*.8:acc*.5))*dt+imp*.95;l+=lv*dt;
      sv+=(-(34*34)*s-2*.36*34*sv)*dt+imp*9;s+=sv*dt;
      for(let i=0;i<6;i++){const f=20+i*1.7;jv[i]+=(-f*f*j[i]-2*.3*f*jv[i]-acc*1.1)*dt+imp*1.2;j[i]+=jv[i]*dt}
    }
    return F}
  const A=run(DUR,true),B=run(LOOP,false),ZERO=[0,0,RD,0,1,0,0,0,0,0,0,0];
  const tl=knocks[KNOCKS-1];
  // ---- drawing
  const el=(n,o,to)=>{const e=document.createElementNS(NS,n);for(const k in o)e.setAttribute(k,o[k]);to.appendChild(e);return e};
  const layers=['c-shade','c-ink'].map((id,q)=>{const root=$(id),g=[...root.children],fill=q?'#ff8147':'#cfe0e6';
    return{root,g,q,d:DOT.map((_,i)=>el('circle',{r:DR,fill},i?g[i<3?0:1]:root))}});
  const pegs=[];for(let a=0;a<360;a+=STEP){const c=REST-LAST-a,v=(c+720)%360;pegs.push(el('circle',{cx:(PEG*Math.cos(c*rad)).toFixed(1),cy:(-PEG*Math.sin(c*rad)).toFixed(1),r:PR,fill:v<180?'#0c465c':'#4fa3a7'},$('c-pegs')))}
  const f=v=>v.toFixed(2), pol=(a,r)=>[r*Math.cos(a*rad),-r*Math.sin(a*rad)], soft=(v,m)=>m*Math.tanh(v/m);
  const seek=t=>{
    t=Math.max(0,t);const intro=t<DUR,F=intro?A:B,u=intro?t:(t-DUR)%LOOP,x=u*HZ,i=Math.min(F.length-2,x|0),k=clamp(x-i,0,1);
    const end=1-ss((u-(intro?DUR:LOOP)+.4)/.36), P=ZERO.map((z,n)=>z+((F[i][n]*(1-k)+F[i+1][n]*k)-z)*end);
    const [p,l,r,s,S]=P, rot=[p,p+soft(l,1.6)], sc=Math.max(S,.0001).toFixed(4);
    const h=intro?ss(t/.14)*(1-ss((t-.62)/.3)):0, dx=-15*h, dy=19*h;             // soft shadow: only while the wheel is off the page
    for(const y of layers){
      if(!y.q){y.root.setAttribute('visibility',h>.001?'visible':'hidden');y.root.setAttribute('opacity',f(ss(h*1.6)))}
      const sh=y.q?'':`translate(${f(dx)} ${f(dy)}) `;
      y.g.forEach((g,n)=>g.setAttribute('transform',`${sh}rotate(${rot[n].toFixed(3)}) scale(${sc})`));
      y.d.forEach((c,n)=>{let X,Y,R=DR;
        if(n==0){const on=ss((HOLD-r)/(HOLD-RD)),q=soft(s,13)*(1-on)+soft(P[6]*8.2,9)*on;[X,Y]=pol(REST-p*on-q/r/rad,r*S);R*=S;if(!y.q){X+=dx;Y+=dy}}
        else{const o=DOT[n],m=Math.hypot(o[0],o[1]);[X,Y]=pol(Math.atan2(-o[1],o[0])/rad-soft(P[6+n]*rad*m,6)/m/rad,m)}
        c.setAttribute('cx',f(X));c.setAttribute('cy',f(Y));c.setAttribute('r',f(R))});
    }
    const G=$('c-pegs'),show=intro&&t<tl+.45;G.setAttribute('visibility',show?'visible':'hidden');
    G.setAttribute('transform',`rotate(${rot[0].toFixed(3)}) scale(${sc})`);
    pegs.forEach((c,n)=>{const far=Math.min(n,pegs.length-n),z=show?PR*(1-clamp((t-tl-.05-far*.016)/.2,0,1)**2):0;c.setAttribute('r',z<2.5&&t>tl?0:f(z))})
  };
  return {intro:DUR,loop:LOOP,seek};
};
wheel.art = `<svg viewBox="-545 -545 1090 1090" role="img" aria-label="الخميس الونيس"><g id="c-shade" fill="#cfe0e6" visibility="hidden"><g><use href="#c-khamees"/></g><g><use href="#c-wanees"/></g></g><g id="c-pegs" visibility="hidden"></g><g id="c-ink"><g id="c-up" fill="#0c465c"><path id="c-khamees" d="M261.6-378.7C261-382.9 264.2-386.7 268.5-386.7L310.9-386.7C314.4-386.7 317.4-384.1 317.8-380.6C329.9-294.5 338-233.6 338-167C338-120.2 306.8-89 260-89L-288.5-89C-294.9-89-300.2-83.9-300.5-77.5L-300.6-75C-302.7 29-350.1 63-396 63C-444.9 63-507.2 28-496.3-60.9A500 500 0 0 1-461.3-192.9C-459.8-196.5-455.7-198.1-452.1-196.6L-411.8-179C-408.2-177.5-406.6-173.4-408.1-169.8A442 442 0 0 0-433.1-88.1C-448.6-12.3-418.5 11-393 11C-375.1 11-350-0.9-350-66L-350-256C-350-259.9-346.9-263-343-263L-309-263C-305.1-263-302-259.9-302-256L-302-148C-302-141.4-296.6-136-290-136L-288-136C-281.4-136-276-141.4-276-148L-276-256C-276-259.9-272.9-263-269-263L-235-263C-231.1-263-228-259.9-228-256L-228-148C-228-141.4-222.6-136-216-136L-214-136C-207.4-136-202-141.4-202-148L-202-256C-202-259.9-198.9-263-195-263L-161-263C-157.1-263-154-259.9-154-256L-154-148C-154-141.4-148.6-136-142-136L-134-136C-127.4-136-122-141.4-122-148L-122-282C-122-285.9-118.9-289-115-289L-81-289C-77.1-289-74-285.9-74-282L-74-148C-74-141.4-68.6-136-62-136L-59-136C-52.4-136-47-141.4-47-148L-47-187C-47-252.7-19-293 23-293C65-293 93-252.7 93-187L93-155C93-147.7 102.8-145.2 106.2-151.7L159.6-252.1C160.6-254 160.5-256.4 159.3-258.2L139.2-289.1C72.3-392.1 70.5-446.3-23.1-441.4A442 442 0 0 0-208.1-389.9C-211.5-388.1-215.8-389.3-217.7-392.7L-239-431.2C-240.9-434.6-239.7-438.8-236.3-440.7A500 500 0 0 1-17.4-499.7C92.1-503.5 105.7-447.2 187.9-320.7L219.6-271.9C223.5-265.8 223.9-258 220.5-251.6L169.9-156.6C165-147.2 171.7-136 182.3-136L256-136C270.4-136 282-147.6 282-162L282-167C282-234 273.5-294.1 261.6-378.7ZM23-246C9.1-246 2-227.3 2-191C2-154.7 9.1-136 23-136C36.9-136 44-154.7 44-191C44-227.3 36.9-246 23-246ZM398.8-289.8C402-292 406.4-291.4 408.6-288.2A500 500 0 0 1 490.7-95.9C491.5-92.1 488.9-88.4 485.1-87.8L441.8-79.9C438-79.2 434.4-81.8 433.6-85.6A442 442 0 0 0 361.7-254.1C359.4-257.3 360.1-261.6 363.2-263.9L398.8-289.8Z"/></g><g id="c-low" fill="#4fa3a7"><path id="c-wanees" d="M406-28.4C409.9-28.7 413.2-25.8 413.4-21.9A414 414 0 0 1 389 141.6C353.5 239.3 327.2 283 292 283L266 283C260.5 283 256 287.5 256 293L256 325C256 435.9 197.9 461 158.7 474.2A500 500 0 0 1-228.5 444.7C-232 443-233.3 438.7-231.4 435.3L-210.8 396.4C-209 393-204.7 391.7-201.3 393.5A442 442 0 0 0 114.4 426.9C143.3 419.2 201 400.5 201 325L201 293C201 287.5 196.5 283 191 283L184 283C140.8 283 112 246.5 112 187L112 185C112 118 140.8 77 184 77C227.2 77 256 118 256 185L256 218C256 227.9 264.1 236 274 236L278 236C314.9 236 326.7 177.8 349.3 87.1A360 360 0 0 0 359.5-18.1C359.3-22 362.2-25.3 366.1-25.6L406-28.4ZM184 124C168.8 124 161 143 161 180C161 217 168.8 236 184 236C199.2 236 207 217 207 180C207 143 199.2 124 184 124ZM78 83C81.9 83 85 86.1 85 90L85 249C85 268.7 70.7 283 51 283L-203.3 283C-209.8 283-215.1 288.2-215.3 294.7L-215.3 297C-216.7 364.7-309.3 403.7-371.6 334.6A500 500 0 0 1-486.6 115C-487.5 111.3-485.1 107.5-481.3 106.7L-438.4 97.2C-434.6 96.3-430.9 98.7-430 102.5A442 442 0 0 0-333.6 290C-308 319.4-265 302.2-265 270L-265 116C-265 112.1-261.9 109-258 109L-224 109C-220.1 109-217 112.1-217 116L-217 224C-217 230.6-211.6 236-205 236L-203 236C-196.4 236-191 230.6-191 224L-191 116C-191 112.1-187.9 109-184 109L-150 109C-146.1 109-143 112.1-143 116L-143 224C-143 230.6-137.6 236-131 236L-129 236C-122.4 236-117 230.6-117 224L-117 116C-117 112.1-113.9 109-110 109L-76 109C-72.1 109-69 112.1-69 116L-69 224C-69 230.6-63.6 236-57 236L-49 236C-42.4 236-37 230.6-37 224L-37 90C-37 86.1-33.9 83-30 83L4 83C7.9 83 11 86.1 11 90L11 224C11 230.6 16.4 236 23 236L25 236C31.6 236 37 230.6 37 224L37 90C37 86.1 40.1 83 44 83L78 83ZM492.3 25.8C496.2 26 499.2 29.3 498.9 33.2A500 500 0 0 1 416.1 277.2C414 280.4 409.6 281.2 406.4 279L370.2 254.1C367 251.9 366.2 247.6 368.3 244.4A442 442 0 0 0 441 30.1C441.2 26.3 444.5 23.3 448.4 23.5L492.3 25.8Z"/></g></g></svg>`;

const box = document.getElementById("wordmark");
const versions = { ribbon, wheel };
const still = window.matchMedia("(prefers-reduced-motion: reduce)");
const KEY = "wanees_logo_v1"; // the last two picks, so that the same one never comes three times in a row

function pick() {
  let past = [];
  try { past = JSON.parse(localStorage.getItem(KEY)) || []; } catch (error) { past = pick.past || []; }
  let name = Math.random() < 0.5 ? "ribbon" : "wheel";
  if (past[0] === name && past[1] === name) name = name === "ribbon" ? "wheel" : "ribbon";
  pick.past = [name, past[0]];
  try { localStorage.setItem(KEY, JSON.stringify(pick.past)); } catch (error) { /* private browsing */ }
  return name;
}

let logo = null;
let time = 0;
let last = 0;
let calm = 0;
let running = 0;

function open() {
  const name = pick();
  box.dataset.logo = name;
  box.innerHTML = versions[name].art;
  logo = versions[name]();
  time = 0; last = 0; calm = 0;
  logo.seek(still.matches ? logo.intro : 0);
  if (!running) running = requestAnimationFrame(tick);
}

function tick(now) {
  running = 0;
  if (document.body.dataset.screen !== "setup") return;
  const step = last ? now - last : 0;
  const waited = step && calm < 2;
  last = now;
  if (waited) { // the first frames of a page are busy: start when they run evenly, or after a second at most
    calm = step < 40 ? calm + 1 : 0;
    tick.wait = (tick.wait || 0) + step;
    if (tick.wait > 900) calm = 2;
  } else if (step) {
    tick.wait = 0;
    time += Math.min(step, 50) / 1000; // a stalled or hidden page picks up where it stopped
  }
  logo.seek(still.matches ? logo.intro : time);
  running = requestAnimationFrame(tick);
}

let shown = "";
function follow() {
  const screen = document.body.dataset.screen;
  if (screen === "setup" && shown !== "setup") open();
  shown = screen;
}
new MutationObserver(follow).observe(document.body, { attributes: true, attributeFilter: ["data-screen"] });
follow();
})();
