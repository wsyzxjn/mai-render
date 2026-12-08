var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/input/errors.ts
var ChartInputError = class extends Error {
  constructor(code, message, context = {}) {
    super(message);
    __publicField(this, "code");
    __publicField(this, "diagnostics");
    this.name = "ChartInputError";
    this.code = code;
    this.diagnostics = [{ ...context, severity: "error", code, message }];
  }
};
function fail(code, message, context = {}) {
  throw new ChartInputError(code, message, context);
}
function numberIn(value, min, max, label) {
  const result = typeof value === "number" ? value : typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;
  if (!Number.isFinite(result) || result < min || result > max)
    fail("NUMBER_RANGE", label + " must be finite and in " + min + ".." + max);
  return result;
}
function integerIn(value, min, max, label) {
  const result = numberIn(value, min, max, label);
  if (!Number.isInteger(result)) fail("INTEGER_REQUIRED", label + " must be an integer");
  return result;
}

// src/input/native-lengths.json
var native_lengths_default = {
  "SI_:1:3": 678.9822,
  "SI_:1:4": 887.145752,
  "SI_:1:5": 960.2545,
  "SI_:1:6": 887.1448,
  "SI_:1:7": 679.0032,
  "SI_:2:4": 678.9822,
  "SI_:2:5": 887.145752,
  "SI_:2:6": 960.2545,
  "SI_:2:7": 887.1448,
  "SI_:2:8": 679.0032,
  "SI_:3:1": 679.0032,
  "SI_:3:5": 678.9822,
  "SI_:3:6": 887.145752,
  "SI_:3:7": 960.2545,
  "SI_:3:8": 887.1448,
  "SI_:4:1": 887.1448,
  "SI_:4:2": 679.0032,
  "SI_:4:6": 678.9822,
  "SI_:4:7": 887.145752,
  "SI_:4:8": 960.2545,
  "SI_:5:1": 960.2545,
  "SI_:5:2": 887.1448,
  "SI_:5:3": 679.0032,
  "SI_:5:7": 678.9822,
  "SI_:5:8": 887.145752,
  "SI_:6:1": 887.145752,
  "SI_:6:2": 960.2545,
  "SI_:6:3": 887.1448,
  "SI_:6:4": 679.0032,
  "SI_:6:8": 678.9822,
  "SI_:7:1": 678.9822,
  "SI_:7:2": 887.145752,
  "SI_:7:3": 960.2545,
  "SI_:7:4": 887.1448,
  "SI_:7:5": 679.0032,
  "SI_:8:2": 678.9822,
  "SI_:8:3": 887.145752,
  "SI_:8:4": 960.2545,
  "SI_:8:5": 887.1448,
  "SI_:8:6": 679.0032,
  "SCL:1:1": 3015.018,
  "SCL:1:2": 2638.275,
  "SCL:1:3": 2261.58325,
  "SCL:1:4": 1884.60876,
  "SCL:1:5": 1507.67688,
  "SCL:1:6": 1130.674,
  "SCL:1:7": 753.914246,
  "SCL:1:8": 376.843567,
  "SCL:2:1": 376.843567,
  "SCL:2:2": 3015.018,
  "SCL:2:3": 2638.275,
  "SCL:2:4": 2261.58325,
  "SCL:2:5": 1884.60876,
  "SCL:2:6": 1507.67688,
  "SCL:2:7": 1130.674,
  "SCL:2:8": 753.914246,
  "SCL:3:1": 753.914246,
  "SCL:3:2": 376.843567,
  "SCL:3:3": 3015.018,
  "SCL:3:4": 2638.275,
  "SCL:3:5": 2261.58325,
  "SCL:3:6": 1884.60876,
  "SCL:3:7": 1507.67688,
  "SCL:3:8": 1130.674,
  "SCL:4:1": 1130.674,
  "SCL:4:2": 753.914246,
  "SCL:4:3": 376.843567,
  "SCL:4:4": 3015.018,
  "SCL:4:5": 2638.275,
  "SCL:4:6": 2261.58325,
  "SCL:4:7": 1884.60876,
  "SCL:4:8": 1507.67688,
  "SCL:5:1": 1507.67688,
  "SCL:5:2": 1130.674,
  "SCL:5:3": 753.914246,
  "SCL:5:4": 376.843567,
  "SCL:5:5": 3015.018,
  "SCL:5:6": 2638.275,
  "SCL:5:7": 2261.58325,
  "SCL:5:8": 1884.60876,
  "SCL:6:1": 1884.60876,
  "SCL:6:2": 1507.67688,
  "SCL:6:3": 1130.674,
  "SCL:6:4": 753.914246,
  "SCL:6:5": 376.843567,
  "SCL:6:6": 3015.018,
  "SCL:6:7": 2638.275,
  "SCL:6:8": 2261.58325,
  "SCL:7:1": 2261.58325,
  "SCL:7:2": 1884.60876,
  "SCL:7:3": 1507.67688,
  "SCL:7:4": 1130.674,
  "SCL:7:5": 753.914246,
  "SCL:7:6": 376.843567,
  "SCL:7:7": 3015.018,
  "SCL:7:8": 2638.275,
  "SCL:8:1": 2638.275,
  "SCL:8:2": 2261.58325,
  "SCL:8:3": 1884.60876,
  "SCL:8:4": 1507.67688,
  "SCL:8:5": 1130.674,
  "SCL:8:6": 753.914246,
  "SCL:8:7": 376.843567,
  "SCL:8:8": 3015.018,
  "SCR:1:1": 3015.018,
  "SCR:1:2": 376.843567,
  "SCR:1:3": 753.914246,
  "SCR:1:4": 1130.674,
  "SCR:1:5": 1507.67688,
  "SCR:1:6": 1884.60876,
  "SCR:1:7": 2261.58325,
  "SCR:1:8": 2638.275,
  "SCR:2:1": 2638.275,
  "SCR:2:2": 3015.018,
  "SCR:2:3": 376.843567,
  "SCR:2:4": 753.914246,
  "SCR:2:5": 1130.674,
  "SCR:2:6": 1507.67688,
  "SCR:2:7": 1884.60876,
  "SCR:2:8": 2261.58325,
  "SCR:3:1": 2261.58325,
  "SCR:3:2": 2638.275,
  "SCR:3:3": 3015.018,
  "SCR:3:4": 376.843567,
  "SCR:3:5": 753.914246,
  "SCR:3:6": 1130.674,
  "SCR:3:7": 1507.67688,
  "SCR:3:8": 1884.60876,
  "SCR:4:1": 1884.60876,
  "SCR:4:2": 2261.58325,
  "SCR:4:3": 2638.275,
  "SCR:4:4": 3015.018,
  "SCR:4:5": 376.843567,
  "SCR:4:6": 753.914246,
  "SCR:4:7": 1130.674,
  "SCR:4:8": 1507.67688,
  "SCR:5:1": 1507.67688,
  "SCR:5:2": 1884.60876,
  "SCR:5:3": 2261.58325,
  "SCR:5:4": 2638.275,
  "SCR:5:5": 3015.018,
  "SCR:5:6": 376.843567,
  "SCR:5:7": 753.914246,
  "SCR:5:8": 1130.674,
  "SCR:6:1": 1130.674,
  "SCR:6:2": 1507.67688,
  "SCR:6:3": 1884.60876,
  "SCR:6:4": 2261.58325,
  "SCR:6:5": 2638.275,
  "SCR:6:6": 3015.018,
  "SCR:6:7": 376.843567,
  "SCR:6:8": 753.914246,
  "SCR:7:1": 753.914246,
  "SCR:7:2": 1130.674,
  "SCR:7:3": 1507.67688,
  "SCR:7:4": 1884.60876,
  "SCR:7:5": 2261.58325,
  "SCR:7:6": 2638.275,
  "SCR:7:7": 3015.018,
  "SCR:7:8": 376.843567,
  "SCR:8:1": 376.843567,
  "SCR:8:2": 753.914246,
  "SCR:8:3": 1130.674,
  "SCR:8:4": 1507.67688,
  "SCR:8:5": 1884.60876,
  "SCR:8:6": 2261.58325,
  "SCR:8:7": 2638.275,
  "SCR:8:8": 3015.018,
  "SUL:1:1": 1608.842,
  "SUL:1:2": 1464.405,
  "SUL:1:3": 1320.071,
  "SUL:1:4": 1175.66089,
  "SUL:1:5": 1030.70435,
  "SUL:1:6": 2042.011,
  "SUL:1:7": 1897.70386,
  "SUL:1:8": 1753.21729,
  "SUL:2:1": 1753.21729,
  "SUL:2:2": 1608.842,
  "SUL:2:3": 1464.405,
  "SUL:2:4": 1320.071,
  "SUL:2:5": 1175.66089,
  "SUL:2:6": 1030.70435,
  "SUL:2:7": 2042.011,
  "SUL:2:8": 1897.70386,
  "SUL:3:1": 1897.70386,
  "SUL:3:2": 1753.21729,
  "SUL:3:3": 1608.842,
  "SUL:3:4": 1464.405,
  "SUL:3:5": 1320.071,
  "SUL:3:6": 1175.66089,
  "SUL:3:7": 1030.70435,
  "SUL:3:8": 2042.011,
  "SUL:4:1": 2042.011,
  "SUL:4:2": 1897.70386,
  "SUL:4:3": 1753.21729,
  "SUL:4:4": 1608.842,
  "SUL:4:5": 1464.405,
  "SUL:4:6": 1320.071,
  "SUL:4:7": 1175.66089,
  "SUL:4:8": 1030.70435,
  "SUL:5:1": 1030.70435,
  "SUL:5:2": 2042.011,
  "SUL:5:3": 1897.70386,
  "SUL:5:4": 1753.21729,
  "SUL:5:5": 1608.842,
  "SUL:5:6": 1464.405,
  "SUL:5:7": 1320.071,
  "SUL:5:8": 1175.66089,
  "SUL:6:1": 1175.66089,
  "SUL:6:2": 1030.70435,
  "SUL:6:3": 2042.011,
  "SUL:6:4": 1897.70386,
  "SUL:6:5": 1753.21729,
  "SUL:6:6": 1608.842,
  "SUL:6:7": 1464.405,
  "SUL:6:8": 1320.071,
  "SUL:7:1": 1320.071,
  "SUL:7:2": 1175.66089,
  "SUL:7:3": 1030.70435,
  "SUL:7:4": 2042.011,
  "SUL:7:5": 1897.70386,
  "SUL:7:6": 1753.21729,
  "SUL:7:7": 1608.842,
  "SUL:7:8": 1464.405,
  "SUL:8:1": 1464.405,
  "SUL:8:2": 1320.071,
  "SUL:8:3": 1175.66089,
  "SUL:8:4": 1030.70435,
  "SUL:8:5": 2042.011,
  "SUL:8:6": 1897.70386,
  "SUL:8:7": 1753.21729,
  "SUL:8:8": 1608.842,
  "SUR:1:1": 1608.842,
  "SUR:1:2": 1753.21729,
  "SUR:1:3": 1897.70386,
  "SUR:1:4": 2042.011,
  "SUR:1:5": 1030.70435,
  "SUR:1:6": 1175.66089,
  "SUR:1:7": 1320.071,
  "SUR:1:8": 1464.405,
  "SUR:2:1": 1464.405,
  "SUR:2:2": 1608.842,
  "SUR:2:3": 1753.21729,
  "SUR:2:4": 1897.70386,
  "SUR:2:5": 2042.011,
  "SUR:2:6": 1030.70435,
  "SUR:2:7": 1175.66089,
  "SUR:2:8": 1320.071,
  "SUR:3:1": 1320.071,
  "SUR:3:2": 1464.405,
  "SUR:3:3": 1608.842,
  "SUR:3:4": 1753.21729,
  "SUR:3:5": 1897.70386,
  "SUR:3:6": 2042.011,
  "SUR:3:7": 1030.70435,
  "SUR:3:8": 1175.66089,
  "SUR:4:1": 1175.66089,
  "SUR:4:2": 1320.071,
  "SUR:4:3": 1464.405,
  "SUR:4:4": 1608.842,
  "SUR:4:5": 1753.21729,
  "SUR:4:6": 1897.70386,
  "SUR:4:7": 2042.011,
  "SUR:4:8": 1030.70435,
  "SUR:5:1": 1030.70435,
  "SUR:5:2": 1175.66089,
  "SUR:5:3": 1320.071,
  "SUR:5:4": 1464.405,
  "SUR:5:5": 1608.842,
  "SUR:5:6": 1753.21729,
  "SUR:5:7": 1897.70386,
  "SUR:5:8": 2042.011,
  "SUR:6:1": 2042.011,
  "SUR:6:2": 1030.70435,
  "SUR:6:3": 1175.66089,
  "SUR:6:4": 1320.071,
  "SUR:6:5": 1464.405,
  "SUR:6:6": 1608.842,
  "SUR:6:7": 1753.21729,
  "SUR:6:8": 1897.70386,
  "SUR:7:1": 1897.70386,
  "SUR:7:2": 2042.011,
  "SUR:7:3": 1030.70435,
  "SUR:7:4": 1175.66089,
  "SUR:7:5": 1320.071,
  "SUR:7:6": 1464.405,
  "SUR:7:7": 1608.842,
  "SUR:7:8": 1753.21729,
  "SUR:8:1": 1753.21729,
  "SUR:8:2": 1897.70386,
  "SUR:8:3": 2042.011,
  "SUR:8:4": 1030.70435,
  "SUR:8:5": 1175.66089,
  "SUR:8:6": 1320.071,
  "SUR:8:7": 1464.405,
  "SUR:8:8": 1608.842,
  "SSL:1:5": 1437.07178,
  "SSL:2:6": 1437.07178,
  "SSL:3:7": 1437.07178,
  "SSL:4:8": 1437.07178,
  "SSL:5:1": 1437.07178,
  "SSL:6:2": 1437.07178,
  "SSL:7:3": 1437.07178,
  "SSL:8:4": 1437.07178,
  "SSR:1:5": 1437.07178,
  "SSR:2:6": 1437.07178,
  "SSR:3:7": 1437.07178,
  "SSR:4:8": 1437.07178,
  "SSR:5:1": 1437.07178,
  "SSR:6:2": 1437.07178,
  "SSR:7:3": 1437.07178,
  "SSR:8:4": 1437.07178,
  "SV_:1:2": 960.232239,
  "SV_:1:3": 960.2432,
  "SV_:1:4": 960.259033,
  "SV_:1:6": 960.2682,
  "SV_:1:7": 960.2549,
  "SV_:1:8": 960.2424,
  "SV_:2:1": 960.2424,
  "SV_:2:3": 960.232239,
  "SV_:2:4": 960.2432,
  "SV_:2:5": 960.259033,
  "SV_:2:7": 960.2682,
  "SV_:2:8": 960.2549,
  "SV_:3:1": 960.2549,
  "SV_:3:2": 960.2424,
  "SV_:3:4": 960.232239,
  "SV_:3:5": 960.2432,
  "SV_:3:6": 960.259033,
  "SV_:3:8": 960.2682,
  "SV_:4:1": 960.2682,
  "SV_:4:2": 960.2549,
  "SV_:4:3": 960.2424,
  "SV_:4:5": 960.232239,
  "SV_:4:6": 960.2432,
  "SV_:4:7": 960.259033,
  "SV_:5:2": 960.2682,
  "SV_:5:3": 960.2549,
  "SV_:5:4": 960.2424,
  "SV_:5:6": 960.232239,
  "SV_:5:7": 960.2432,
  "SV_:5:8": 960.259033,
  "SV_:6:1": 960.259033,
  "SV_:6:3": 960.2682,
  "SV_:6:4": 960.2549,
  "SV_:6:5": 960.2424,
  "SV_:6:7": 960.232239,
  "SV_:6:8": 960.2432,
  "SV_:7:1": 960.2432,
  "SV_:7:2": 960.259033,
  "SV_:7:4": 960.2682,
  "SV_:7:5": 960.2549,
  "SV_:7:6": 960.2424,
  "SV_:7:8": 960.232239,
  "SV_:8:1": 960.232239,
  "SV_:8:2": 960.2432,
  "SV_:8:3": 960.259033,
  "SV_:8:5": 960.2682,
  "SV_:8:6": 960.2549,
  "SV_:8:7": 960.2424,
  "SXL:1:1": 1711.56909,
  "SXL:1:2": 1375.73413,
  "SXL:1:3": 1065.93188,
  "SXL:1:4": 2369.404,
  "SXL:1:5": 2365.71851,
  "SXL:1:6": 2322.33887,
  "SXL:1:7": 2204.31079,
  "SXL:1:8": 1994.58618,
  "SXL:2:1": 1994.58618,
  "SXL:2:2": 1711.56909,
  "SXL:2:3": 1375.73413,
  "SXL:2:4": 1065.93188,
  "SXL:2:5": 2369.404,
  "SXL:2:6": 2365.71851,
  "SXL:2:7": 2322.33887,
  "SXL:2:8": 2204.31079,
  "SXL:3:1": 2204.31079,
  "SXL:3:2": 1994.58618,
  "SXL:3:3": 1711.56909,
  "SXL:3:4": 1375.73413,
  "SXL:3:5": 1065.93188,
  "SXL:3:6": 2369.404,
  "SXL:3:7": 2365.71851,
  "SXL:3:8": 2322.33887,
  "SXL:4:1": 2322.33887,
  "SXL:4:2": 2204.31079,
  "SXL:4:3": 1994.58618,
  "SXL:4:4": 1711.56909,
  "SXL:4:5": 1375.73413,
  "SXL:4:6": 1065.93188,
  "SXL:4:7": 2369.404,
  "SXL:4:8": 2365.71851,
  "SXL:5:1": 2365.71851,
  "SXL:5:2": 2322.33887,
  "SXL:5:3": 2204.31079,
  "SXL:5:4": 1994.58618,
  "SXL:5:5": 1711.56909,
  "SXL:5:6": 1375.73413,
  "SXL:5:7": 1065.93188,
  "SXL:5:8": 2369.404,
  "SXL:6:1": 2369.404,
  "SXL:6:2": 2365.71851,
  "SXL:6:3": 2322.33887,
  "SXL:6:4": 2204.31079,
  "SXL:6:5": 1994.58618,
  "SXL:6:6": 1711.56909,
  "SXL:6:7": 1375.73413,
  "SXL:6:8": 1065.93188,
  "SXL:7:1": 1065.93188,
  "SXL:7:2": 2369.404,
  "SXL:7:3": 2365.71851,
  "SXL:7:4": 2322.33887,
  "SXL:7:5": 2204.31079,
  "SXL:7:6": 1994.58618,
  "SXL:7:7": 1711.56909,
  "SXL:7:8": 1375.73413,
  "SXL:8:1": 1375.73413,
  "SXL:8:2": 1065.93188,
  "SXL:8:3": 2369.404,
  "SXL:8:4": 2365.71851,
  "SXL:8:5": 2322.33887,
  "SXL:8:6": 2204.31079,
  "SXL:8:7": 1994.58618,
  "SXL:8:8": 1711.56909,
  "SXR:1:1": 1711.56909,
  "SXR:1:2": 1994.58618,
  "SXR:1:3": 2204.31079,
  "SXR:1:4": 2322.33887,
  "SXR:1:5": 2365.71851,
  "SXR:1:6": 2369.404,
  "SXR:1:7": 1065.93188,
  "SXR:1:8": 1375.73413,
  "SXR:2:1": 1375.73413,
  "SXR:2:2": 1711.56909,
  "SXR:2:3": 1994.58618,
  "SXR:2:4": 2204.31079,
  "SXR:2:5": 2322.33887,
  "SXR:2:6": 2365.71851,
  "SXR:2:7": 2369.404,
  "SXR:2:8": 1065.93188,
  "SXR:3:1": 1065.93188,
  "SXR:3:2": 1375.73413,
  "SXR:3:3": 1711.56909,
  "SXR:3:4": 1994.58618,
  "SXR:3:5": 2204.31079,
  "SXR:3:6": 2322.33887,
  "SXR:3:7": 2365.71851,
  "SXR:3:8": 2369.404,
  "SXR:4:1": 2369.404,
  "SXR:4:2": 1065.93188,
  "SXR:4:3": 1375.73413,
  "SXR:4:4": 1711.56909,
  "SXR:4:5": 1994.58618,
  "SXR:4:6": 2204.31079,
  "SXR:4:7": 2322.33887,
  "SXR:4:8": 2365.71851,
  "SXR:5:1": 2365.71851,
  "SXR:5:2": 2369.404,
  "SXR:5:3": 1065.93188,
  "SXR:5:4": 1375.73413,
  "SXR:5:5": 1711.56909,
  "SXR:5:6": 1994.58618,
  "SXR:5:7": 2204.31079,
  "SXR:5:8": 2322.33887,
  "SXR:6:1": 2322.33887,
  "SXR:6:2": 2365.71851,
  "SXR:6:3": 2369.404,
  "SXR:6:4": 1065.93188,
  "SXR:6:5": 1375.73413,
  "SXR:6:6": 1711.56909,
  "SXR:6:7": 1994.58618,
  "SXR:6:8": 2204.31079,
  "SXR:7:1": 2204.31079,
  "SXR:7:2": 2322.33887,
  "SXR:7:3": 2365.71851,
  "SXR:7:4": 2369.404,
  "SXR:7:5": 1065.93188,
  "SXR:7:6": 1375.73413,
  "SXR:7:7": 1711.56909,
  "SXR:7:8": 1994.58618,
  "SXR:8:1": 1994.58618,
  "SXR:8:2": 2204.31079,
  "SXR:8:3": 2322.33887,
  "SXR:8:4": 2365.71851,
  "SXR:8:5": 2369.404,
  "SXR:8:6": 1065.93188,
  "SXR:8:7": 1375.73413,
  "SXR:8:8": 1711.56909,
  "SLL:1:2": 1566.14771,
  "SLL:1:3": 1639.273,
  "SLL:1:4": 1566.15381,
  "SLL:1:5": 1358.005,
  "SLL:2:3": 1566.14771,
  "SLL:2:4": 1639.273,
  "SLL:2:5": 1566.15381,
  "SLL:2:6": 1358.005,
  "SLL:3:4": 1566.14771,
  "SLL:3:5": 1639.273,
  "SLL:3:6": 1566.15381,
  "SLL:3:7": 1358.005,
  "SLL:4:5": 1566.14771,
  "SLL:4:6": 1639.273,
  "SLL:4:7": 1566.15381,
  "SLL:4:8": 1358.005,
  "SLL:5:1": 1358.005,
  "SLL:5:6": 1566.14771,
  "SLL:5:7": 1639.273,
  "SLL:5:8": 1566.15381,
  "SLL:6:1": 1566.15381,
  "SLL:6:2": 1358.005,
  "SLL:6:7": 1566.14771,
  "SLL:6:8": 1639.273,
  "SLL:7:1": 1639.273,
  "SLL:7:2": 1566.15381,
  "SLL:7:3": 1358.005,
  "SLL:7:8": 1566.14771,
  "SLL:8:1": 1566.14771,
  "SLL:8:2": 1639.273,
  "SLL:8:3": 1566.15381,
  "SLL:8:4": 1358.005,
  "SLR:1:5": 1358.005,
  "SLR:1:6": 1566.15381,
  "SLR:1:7": 1639.273,
  "SLR:1:8": 1566.14771,
  "SLR:2:1": 1566.14771,
  "SLR:2:6": 1358.005,
  "SLR:2:7": 1566.15381,
  "SLR:2:8": 1639.273,
  "SLR:3:1": 1639.273,
  "SLR:3:2": 1566.14771,
  "SLR:3:7": 1358.005,
  "SLR:3:8": 1566.15381,
  "SLR:4:1": 1566.15381,
  "SLR:4:2": 1639.273,
  "SLR:4:3": 1566.14771,
  "SLR:4:8": 1358.005,
  "SLR:5:1": 1358.005,
  "SLR:5:2": 1566.15381,
  "SLR:5:3": 1639.273,
  "SLR:5:4": 1566.14771,
  "SLR:6:2": 1358.005,
  "SLR:6:3": 1566.15381,
  "SLR:6:4": 1639.273,
  "SLR:6:5": 1566.14771,
  "SLR:7:3": 1358.005,
  "SLR:7:4": 1566.15381,
  "SLR:7:5": 1639.273,
  "SLR:7:6": 1566.14771,
  "SLR:8:4": 1358.005,
  "SLR:8:5": 1566.15381,
  "SLR:8:6": 1639.273,
  "SLR:8:7": 1566.14771,
  "SF_:1:4": 887.145752,
  "SF_:1:5": 960.2545,
  "SF_:1:6": 887.1448,
  "SF_:2:5": 887.145752,
  "SF_:2:6": 960.2545,
  "SF_:2:7": 887.1448,
  "SF_:3:6": 887.145752,
  "SF_:3:7": 960.2545,
  "SF_:3:8": 887.1448,
  "SF_:4:1": 887.1448,
  "SF_:4:7": 887.145752,
  "SF_:4:8": 960.2545,
  "SF_:5:1": 960.2545,
  "SF_:5:2": 887.1448,
  "SF_:5:8": 887.145752,
  "SF_:6:1": 887.145752,
  "SF_:6:2": 960.2545,
  "SF_:6:3": 887.1448,
  "SF_:7:2": 887.145752,
  "SF_:7:3": 960.2545,
  "SF_:7:4": 887.1448,
  "SF_:8:3": 887.145752,
  "SF_:8:4": 960.2545,
  "SF_:8:5": 887.1448
};

// src/input/ma2.ts
var SLIDES = [
  "SI_",
  "SCL",
  "SCR",
  "SUL",
  "SUR",
  "SSL",
  "SSR",
  "SV_",
  "SXL",
  "SXR",
  "SLL",
  "SLR",
  "SF_"
];
var OLD = {
  TAP: "NMTAP",
  BRK: "BRTAP",
  XTP: "EXTAP",
  HLD: "NMHLD",
  XHO: "EXHLD",
  STR: "NMSTR",
  BST: "BRSTR",
  XST: "EXSTR",
  TTP: "NMTTP",
  THO: "NMTHO"
};
var HEADER = {
  VERSION: 3,
  FES_MODE: 2,
  BPM_DEF: 5,
  MET_DEF: 3,
  RESOLUTION: 2,
  CLK_DEF: 2,
  COMPATIBLE_CODE: 2,
  BPM: 4,
  MET: 5,
  CLK: 3,
  SEF: 4
};
var lengths = native_lengths_default;
function normalizeMa2(text, diagnostics) {
  const records = [];
  let resolution = 1920, hasResolution = false, bpm = 0, noteCount = 0, totalRecords = 0;
  const headerSeen = /* @__PURE__ */ new Set();
  const rows = text.replace(/^\uFEFF/, "").split(/\r?\n/);
  if (rows.length > 5e3) fail("HOST_LIMIT", "MA2 exceeds native host limit of 5000 lines");
  rows.forEach((raw, i) => {
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith("//")) return;
    const f = trimmed.split(/\s+/), tag = f[0];
    if (/^(?:T_|TTM_)/.test(tag)) {
      if (f.length !== 2 || !Number.isFinite(Number(f[1])))
        fail("MA2_TOTAL", "Invalid scoring metadata", { line: i + 1, token: trimmed });
      records.push({ tag, f, line: i + 1, note: false, slide: false });
      totalRecords++;
      return;
    }
    const canonical = OLD[tag] ?? (SLIDES.includes(tag) ? "NM" + tag : tag);
    const prefix2 = canonical.slice(0, 2), base = canonical.slice(2);
    const slide = ["NM", "BR", "EX", "BX", "CN"].includes(prefix2) && SLIDES.includes(base);
    const ring = ["NM", "BR", "EX", "BX"].includes(prefix2) && ["TAP", "STR", "HLD"].includes(base);
    const touch = canonical === "NMTTP" || canonical === "NMTHO";
    const note = ring || touch || slide;
    const count = slide ? 7 : ring ? base === "HLD" ? 5 : 4 : touch ? base === "THO" ? 8 : 7 : HEADER[tag];
    if (count === void 0)
      fail("UNSUPPORTED_MA2_RECORD", "Unknown or unsupported MA2 record " + tag, {
        line: i + 1,
        token: trimmed
      });
    if (f.length !== count)
      fail("MA2_FIELD_COUNT", tag + " requires " + count + " fields; got " + f.length, {
        line: i + 1
      });
    if (!note && !["BPM", "MET", "CLK", "SEF"].includes(tag)) {
      if (headerSeen.has(tag)) fail("MA2_DUPLICATE_HEADER", "Duplicate " + tag, { line: i + 1 });
      headerSeen.add(tag);
    }
    if (tag === "RESOLUTION") {
      resolution = integerIn(f[1], 4, 15360, "resolution");
      hasResolution = true;
    }
    if (tag === "BPM_DEF") {
      f.slice(1).forEach((x) => numberIn(x, 30, 1e3, "BPM"));
      bpm = Number(f[1]);
    }
    if (tag === "BPM") {
      numberIn(f[3], 30, 1e3, "BPM");
      if (!bpm) bpm = Number(f[3]);
    }
    if (tag === "FES_MODE" && integerIn(f[1], 0, 1, "FES_MODE") !== 0)
      fail("UNSUPPORTED_FES", "Native host does not support FES_MODE 1");
    if (tag === "CLK_DEF") integerIn(f[1], 0, 1e8, "CLK_DEF");
    if (tag === "MET_DEF" || tag === "MET") {
      const k = tag === "MET" ? 3 : 1;
      integerIn(f[k], 1, 16, "meter denominator");
      integerIn(f[k + 1], 1, 16, "meter numerator");
    }
    if (tag === "SEF") integerIn(f[3], 0, 5, "SEF effect id");
    if (note || ["BPM", "MET", "CLK", "SEF"].includes(tag)) {
      integerIn(f[1], 0, 512, "bar");
      integerIn(f[2], 0, 15359, "grid");
    }
    if (note) {
      integerIn(f[3], 0, 7, "position");
      if (base === "HLD" || base === "THO")
        integerIn(f[4], base === "THO" ? 1 : 0, 1e8, "hold length");
      if (slide) {
        integerIn(f[4], 0, 1e8, "slide wait");
        integerIn(f[5], 1, 1e8, "slide duration");
        integerIn(f[6], 0, 7, "slide end");
        const key = base + ":" + (Number(f[3]) + 1) + ":" + (Number(f[6]) + 1);
        if (!lengths[key])
          fail("INVALID_SLIDE_PATH", "No original game path for " + key, { line: i + 1 });
      }
      if (touch) {
        const a = base === "THO" ? 5 : 4;
        if (!["A", "B", "C", "D", "E"].includes(f[a]))
          fail("TOUCH_AREA", "Unknown touch area", { line: i + 1 });
        integerIn(f[a + 1], 0, 1, "fireworks");
        if (!["M1", "L1"].includes(f[a + 2]))
          fail("TOUCH_SIZE", "Unknown touch size", { line: i + 1 });
      }
      if (++noteCount > 4096) fail("HOST_LIMIT", "MA2 exceeds 4096 native note records");
    }
    records.push({ tag, f, line: i + 1, note, slide });
  });
  if (!bpm || !noteCount)
    fail("MA2_REQUIRED", "A BPM definition and at least one note are required");
  if (!hasResolution)
    diagnostics.push({
      severity: "warning",
      code: "DEFAULT_RESOLUTION",
      message: "MA2 omitted RESOLUTION; using the native default 1920."
    });
  const bpms = /* @__PURE__ */ new Set();
  for (const r of records) {
    if (!r.note && !["BPM", "MET", "CLK", "SEF"].includes(r.tag)) continue;
    const tick = Number(r.f[1]) * resolution + Number(r.f[2]);
    if (Number(r.f[2]) >= resolution)
      fail("MA2_GRID", "grid must be smaller than RESOLUTION", { line: r.line });
    const canonical = OLD[r.tag] ?? r.tag;
    const duration = r.slide ? Number(r.f[4]) + Number(r.f[5]) : canonical.endsWith("HLD") || canonical.endsWith("THO") ? Number(r.f[4]) : 0;
    if (tick + duration > 512 * resolution)
      fail("HOST_LIMIT", "Note/event end exceeds 512 bars", { line: r.line });
    if (r.tag === "BPM") {
      if (bpms.has(tick))
        fail("MA2_DUPLICATE_BPM", "Duplicate BPM at the same tick", { line: r.line });
      bpms.add(tick);
    }
  }
  if (totalRecords)
    diagnostics.push({
      severity: "info",
      code: "SCORING_METADATA",
      message: "Scoring total records retained; the native playback host may ignore them.",
      details: { records: totalRecords }
    });
  return {
    ma2Text: records.map((r) => r.f.join("	")).join("\n") + "\n",
    metadata: { bpm },
    stats: {
      resolution,
      sourceNoteCount: noteCount,
      ma2NoteRecords: noteCount,
      maxTimingErrorMs: 0
    }
  };
}

// src/vendor/TimingTimeline.ts
var TimingTimeline = class _TimingTimeline {
  constructor(defaultBpm, bpmEvents = null, divisorEvents = null) {
    __publicField(this, "defaultBpm");
    __publicField(this, "bpmPoints");
    __publicField(this, "divisorEvents");
    this.defaultBpm = defaultBpm;
    this.bpmPoints = this.createBpmPoints(defaultBpm, bpmEvents);
    this.divisorEvents = divisorEvents ? [...divisorEvents].sort((a, b) => a.timing - b.timing) : [];
  }
  static fromChart(chart) {
    return new _TimingTimeline(chart.bpm, chart.bpmEvents, chart.divisorEvents);
  }
  /** 计算指定节拍对应的绝对时刻（ms）。负数或首个变速前的节拍按默认 BPM 线性推算。 */
  msFromBeat(beat) {
    const pointIndex = this.findLastLe(this.bpmPoints, (p) => p.timing, beat);
    if (pointIndex < 0) {
      return 6e4 * beat / this.defaultBpm;
    }
    const point = this.bpmPoints[pointIndex];
    return point.cumulativeMs + (beat - point.timing) * 6e4 / point.bpm;
  }
  /** 计算指定绝对时刻（ms）对应的节拍。负数或首个变速前的时间按默认 BPM 线性推算。 */
  beatFromMs(ms) {
    const pointIndex = this.findLastLe(this.bpmPoints, (p) => p.cumulativeMs, ms);
    if (pointIndex < 0) {
      return ms * this.defaultBpm / 6e4;
    }
    const point = this.bpmPoints[pointIndex];
    return point.timing + (ms - point.cumulativeMs) * point.bpm / 6e4;
  }
  /** 获取指定节拍处生效的 BPM。早于首个变速事件时返回默认 BPM。 */
  bpmAtBeat(beat) {
    const pointIndex = this.findLastLe(this.bpmPoints, (p) => p.timing, beat);
    return pointIndex < 0 ? this.defaultBpm : this.bpmPoints[pointIndex].bpm;
  }
  /** 获取指定节拍处生效的分频数。早于首个分频事件或未提供时默认返回 4。 */
  divisorAtBeat(beat) {
    const index = this.findLastLe(this.divisorEvents, (e) => e.timing, beat);
    return index < 0 ? 4 : this.divisorEvents[index].divisor;
  }
  createBpmPoints(defaultBpm, bpmEvents) {
    if (!bpmEvents || bpmEvents.length === 0) return [];
    const sortedEvents = [...bpmEvents].sort((a, b) => a.timing - b.timing);
    const points = [];
    let currentBpm = defaultBpm;
    let lastBeat = 0;
    let cumulativeMs = 0;
    for (const event of sortedEvents) {
      cumulativeMs += (event.timing - lastBeat) * 6e4 / currentBpm;
      points.push({
        timing: event.timing,
        bpm: event.bpm,
        cumulativeMs
      });
      lastBeat = event.timing;
      currentBpm = event.bpm;
    }
    return points;
  }
  findLastLe(arr, getValue, target) {
    let lo = 0;
    let hi = arr.length - 1;
    let result = -1;
    while (lo <= hi) {
      const mid = lo + hi >> 1;
      if (getValue(arr[mid]) <= target) {
        result = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return result;
  }
};

// src/input/simai.ts
var N = "(?:\\d+(?:\\.\\d+)?|\\.\\d+)";
var DELAY = String.fromCharCode(96);
var prefix = (b, x) => b ? x ? "BX" : "BR" : x ? "EX" : "NM";
var upper = (p) => [1, 2, 7, 8].includes(p);
var checked = (s, min, max, label) => numberIn(s, min, max, label);
function timing(text, bpm, slide) {
  let m;
  const value = (s, label, min = 0) => checked(s, min, 1800, label);
  if (m = text.match(new RegExp("^#(" + N + ")$")))
    return { wait: 6e4 / bpm, duration: value(m[1], "duration") * 1e3 };
  if (slide && (m = text.match(new RegExp("^(" + N + ")##(.+)$")))) {
    const duration = m[2].match(new RegExp("^" + N + "$")) ? value(m[2], "duration") * 1e3 : timing(m[2], bpm, false).duration;
    return { wait: value(m[1], "slide delay") * 1e3, duration };
  }
  if (m = text.match(new RegExp("^(" + N + ")#(" + N + ")$")))
    return {
      wait: 6e4 / checked(m[1], 30, 1e3, "duration BPM"),
      duration: value(m[2], "duration") * 1e3
    };
  if (m = text.match(new RegExp("^(?:(" + N + ")#)?(" + N + "):(" + N + ")(?:##(" + N + "))?$"))) {
    const localBpm = m[1] ? checked(m[1], 30, 1e3, "slide BPM") : bpm;
    const beats = 4 / checked(m[2], 1e-3, 1e6, "duration divisor") * value(m[3], "duration beats");
    return {
      wait: 6e4 / localBpm,
      duration: m[4] ? value(m[4], "duration") * 1e3 : 6e4 * beats / localBpm
    };
  }
  return fail("SIMAI_TIMING", "Invalid duration notation", { token: text });
}
function path(text, start) {
  const result = [];
  let current = start, rest = text;
  while (rest) {
    const m = rest.match(/^(pp|qq|V[1-8]|[-<>^vpqszw])([1-8])([bx]*)(?:\[([^\]]+)\])?([bx]*)/);
    if (!m)
      fail("SIMAI_SLIDE_SYNTAX", "Invalid slide path or trailing characters", { token: rest });
    rest = rest.slice(m[0].length);
    const end = Number(m[2]), shape = m[1], mods = m[3] + m[5], delta = (end - current + 8) % 8;
    let kind;
    const simple = {
      "-": "SI_",
      p: "SUL",
      q: "SUR",
      pp: "SXL",
      qq: "SXR",
      s: "SSL",
      z: "SSR",
      v: "SV_",
      w: "SF_"
    };
    if (shape.startsWith("V")) {
      const mid = Number(shape[1]), left = (current + 5) % 8 + 1, right = (current + 1) % 8 + 1;
      if (mid === left && delta >= 1 && delta <= 4) kind = "SLL";
      else if (mid === right && delta >= 4 && delta <= 7) kind = "SLR";
      else
        fail("INVALID_SLIDE_PATH", "Grand-V must have an original game corner and end position", {
          token: m[0]
        });
    } else if (shape === "^") {
      if (delta === 0 || delta === 4)
        fail("INVALID_SLIDE_PATH", "Short arc must span fewer than four positions", {
          token: m[0]
        });
      kind = delta < 4 ? "SCR" : "SCL";
    } else if (shape === ">" || shape === "<")
      kind = shape === ">" === upper(current) ? "SCR" : "SCL";
    else kind = simple[shape];
    const length = lengths[kind + ":" + current + ":" + end];
    if (!length)
      fail("INVALID_SLIDE_PATH", "No original game path for " + kind + ":" + current + ":" + end);
    result.push({
      kind,
      start: current,
      end,
      length,
      timing: m[4],
      break: mods.includes("b"),
      ex: mods.includes("x")
    });
    current = end;
    if (result.length > 64) fail("HOST_LIMIT", "A slide may contain at most 64 segments");
  }
  if (!result.length) fail("SIMAI_SLIDE_SYNTAX", "Empty slide branch");
  if (result.length > 1 && result.some((s) => s.kind === "SF_"))
    fail("UNSUPPORTED_SIMAI_CHAIN", "A fan slide cannot be chained to another path");
  return result;
}
function convertSimai(text, spec, diagnostics) {
  const metadata = {}, bodies = /* @__PURE__ */ new Map();
  let current = null, loose = "";
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/\|\|.*$/, "").trim();
    if (!line) continue;
    const field = line.match(/^&([^=]+)=(.*)$/);
    if (field) {
      const key = field[1].trim().toLowerCase(), v = field[2].trim(), match = key.match(/^inotes?_([1-6])$/);
      current = null;
      if (match) {
        current = Number(match[1]);
        if (bodies.has(current))
          fail("SIMAI_DUPLICATE_DIFFICULTY", "Duplicate difficulty " + current);
        bodies.set(current, v);
      } else {
        if (/^inotes?_/.test(key))
          fail("SIMAI_DIFFICULTY", "Supported simai difficulties are 1..6");
        metadata[key] = v;
      }
    } else if (line.startsWith("&"))
      fail("SIMAI_METADATA", "Malformed metadata line", { token: line });
    else if (current !== null) bodies.set(current, bodies.get(current) + line);
    else loose += line;
  }
  const aliases = {
    easy: 1,
    basic: 2,
    advanced: 3,
    expert: 4,
    master: 5,
    remaster: 6,
    "re:master": 6
  };
  const difficulty = spec.difficulty == null ? bodies.size ? Math.max(...bodies.keys()) : 4 : aliases[String(spec.difficulty).toLowerCase()] ?? integerIn(spec.difficulty, 1, 6, "difficulty");
  let body = bodies.size ? bodies.get(difficulty) : loose;
  if (!body) fail("SIMAI_DIFFICULTY", "Selected simai difficulty is empty or absent");
  body = body.replace(/\s+/g, "");
  const firstInline = body.match(new RegExp("\\((" + N + ")\\)"));
  const defaultBpm = checked(metadata.bpm ?? firstInline?.[1] ?? "", 30, 1e3, "initial BPM");
  const firstMs = metadata.first == null ? 0 : checked(metadata.first, -600, 600, "first seconds") * 1e3;
  const slots = [], events = [];
  let beat = 0, ms = 0, bpm = defaultBpm, divisor = 4, slotSeconds = null, hs = 1, ended = false;
  const pieces = body.split(",");
  if (pieces.length > 3e4) fail("HOST_LIMIT", "Simai exceeds 30000 time slots");
  for (const original of pieces) {
    let content = "";
    for (let i = 0; i < original.length; ) {
      const rest = original.slice(i);
      let m;
      if (m = rest.match(new RegExp("^\\((" + N + ")\\)"))) {
        bpm = checked(m[1], 30, 1e3, "BPM");
        events.push({ timing: beat, bpm });
        i += m[0].length;
      } else if (m = rest.match(new RegExp("^\\{#(" + N + ")\\}"))) {
        slotSeconds = checked(m[1], 1e-6, 1800, "slot seconds");
        i += m[0].length;
      } else if (m = rest.match(new RegExp("^\\{(" + N + ")\\}"))) {
        divisor = checked(m[1], 0.01, 1e6, "divisor");
        slotSeconds = null;
        i += m[0].length;
      } else if (m = rest.match(/^<HS\*([-+]?\d*\.?\d+)>/i)) {
        hs = checked(m[1], 0.05, 20, "hiSpeed");
        i += m[0].length;
      } else {
        content += original[i++];
      }
    }
    if (content === "E") ended = true;
    else if (content) {
      if (ended) fail("SIMAI_AFTER_END", "Notes appear after E");
      slots.push({ text: content, beat, ms, bpm, hs });
    }
    const step = slotSeconds === null ? 6e4 * 4 / divisor / bpm : slotSeconds * 1e3;
    beat += step * bpm / 6e4;
    ms += step;
    if (ms > 18e5) fail("HOST_LIMIT", "Simai exceeds thirty minutes");
  }
  const eventMap = /* @__PURE__ */ new Map([[0, defaultBpm]]);
  for (const e of events) eventMap.set(e.timing, e.bpm);
  const resolution = integerIn(spec.resolution ?? 15360, 4, 15360, "resolution"), outputEvents = /* @__PURE__ */ new Map();
  for (const [beat2, value] of eventMap) {
    const tick2 = Math.round(beat2 * resolution / 4);
    if (outputEvents.has(tick2) && outputEvents.get(tick2) !== value)
      fail("SIMAI_RESOLUTION", "Two BPM changes collapse onto one tick");
    outputEvents.set(tick2, value);
  }
  const nativeTimeline = new TimingTimeline(
    defaultBpm,
    [...outputEvents].map(([t, bpm2]) => ({ timing: t * 4 / resolution, bpm: bpm2 }))
  );
  let maxTimingErrorMs = 0;
  function tick(at) {
    const t = Math.round(nativeTimeline.beatFromMs(at) * resolution / 4);
    maxTimingErrorMs = Math.max(
      maxTimingErrorMs,
      Math.abs(nativeTimeline.msFromBeat(t * 4 / resolution) - at)
    );
    if (t < 0 || t > 512 * resolution) fail("HOST_LIMIT", "Note end exceeds 512 bars");
    return t;
  }
  const records = [], overrides = [];
  let sourceNoteCount = 0;
  function add(tag, at, pos, fields, s, extra = {}) {
    const index = records.length;
    records.push(
      [tag, Math.floor(at / resolution), at % resolution, pos - 1, ...fields].join("	")
    );
    overrides.push({
      sourceIndex: index,
      hiSpeed: s.hs,
      headlessMode: 0,
      starSpin: 0,
      chainRoot: -1,
      parent: -1,
      perSegmentTiming: false,
      ...extra
    });
    if (records.length > 4096) fail("HOST_LIMIT", "Simai exceeds 4096 native note records");
    return index;
  }
  for (const s of slots) {
    const fakeGroups = s.text.split(DELAY);
    if (fakeGroups.some((g) => !g)) fail("SIMAI_NOTE", "An empty delayed group is not a note");
    for (const [delayIndex, group] of fakeGroups.entries())
      for (const token of group.split("/")) {
        if (!token) fail("SIMAI_NOTE", "An empty simultaneous group is not a note");
        const at = s.ms + delayIndex * 1875 / s.bpm;
        const head = tick(at);
        let m;
        sourceNoteCount++;
        if (/^[1-8]{2,}$/.test(token)) {
          for (const d of token) add("NMTAP", head, Number(d), [], s);
          continue;
        }
        if (m = token.match(/^([ABCDE])([1-8]?)([hbfx]*)(?:\[([^\]]+)\])?$/i)) {
          const area = m[1].toUpperCase(), pos = Number(m[2] || 1), mods = m[3].toLowerCase();
          if (area === "C" ? pos > 2 : !m[2])
            fail("SIMAI_TOUCH", "Invalid touch sensor", { token });
          if (/[bx]/.test(mods))
            fail("UNSUPPORTED_SIMAI_TOUCH", "This game has no break/EX touch note", { token });
          const hold = mods.includes("h");
          if (hold !== !!m[4])
            fail("SIMAI_TIMING", "Touch Hold requires a duration; Touch Tap has none", { token });
          const fields = [];
          if (hold) {
            const end = tick(at + timing(m[4], s.bpm, false).duration);
            if (end <= head) fail("SIMAI_TIMING", "Touch Hold must have positive duration");
            fields.push(end - head);
          }
          fields.push(area, mods.includes("f") ? 1 : 0, "M1");
          add(hold ? "NMTHO" : "NMTTP", head, area === "C" ? 1 : pos, fields, s);
          continue;
        }
        if (m = token.match(/^([1-8])([hbx]*h[hbx]*)(?:\[([^\]]+)\])?([bx]*)$/)) {
          const mods = m[2] + m[4];
          if (!mods.includes("h")) fail("SIMAI_NOTE", "A hold requires h", { token });
          const end = tick(at + (m[3] ? timing(m[3], s.bpm, false).duration : 0));
          add(
            prefix(mods.includes("b"), mods.includes("x")) + "HLD",
            head,
            Number(m[1]),
            [end - head],
            s
          );
          continue;
        }
        if (m = token.match(/^([1-8])([bx$]*)$/)) {
          const stars = (m[2].match(/\$/g) || []).length;
          if (stars > 2) fail("SIMAI_NOTE", "A star tap accepts at most two $ markers", { token });
          add(
            prefix(m[2].includes("b"), m[2].includes("x")) + (stars ? "STR" : "TAP"),
            head,
            Number(m[1]),
            [],
            s,
            { starSpin: stars === 2 ? 2 : stars === 1 ? 1 : 0 }
          );
          continue;
        }
        if (m = token.match(/^([1-8])([bx?!@]*)([-<>^vpqszVw].*)$/)) {
          const pos = Number(m[1]), mods = m[2], headless = mods.includes("!") ? 2 : mods.includes("?") ? 1 : 0;
          if (mods.includes("!") && mods.includes("?") || headless && /[bx@]/.test(mods))
            fail("SIMAI_MODIFIER", "Conflicting slide-head modifiers", { token });
          const parent = headless ? -1 : add(
            prefix(mods.includes("b"), mods.includes("x")) + (mods.includes("@") ? "TAP" : "STR"),
            head,
            pos,
            [],
            s
          );
          const branches = m[3].split("*");
          if (branches.length > 32) fail("HOST_LIMIT", "Too many simultaneous slide branches");
          for (const branch of branches) {
            const segments = path(branch, pos), timed = segments.filter((p) => p.timing !== void 0);
            if (timed.length === 0)
              fail("SIMAI_TIMING", "A slide requires a duration", { token: branch });
            if (timed.length !== 1 && timed.length !== segments.length)
              fail("SIMAI_TIMING", "Specify one total duration or a duration for every segment", {
                token: branch
              });
            if (timed.length === 1 && segments[segments.length - 1].timing === void 0)
              fail("SIMAI_TIMING", "Total duration must follow the last segment", {
                token: branch
              });
            const totalLength = segments.reduce((v, p) => v + p.length, 0), first = timing(timed[0].timing, s.bpm, true);
            const perSegment = timed.length > 1;
            let shoot = at + first.wait, root = -1;
            const allBreak = segments.some((p) => p.break), allEx = segments.some((p) => p.ex);
            for (let i = 0; i < segments.length; i++) {
              const p = segments[i], dur = perSegment ? timing(p.timing, s.bpm, true).duration : first.duration * p.length / totalLength;
              if (dur <= 0)
                fail("SIMAI_TIMING", "Slide duration must be positive", { token: branch });
              const startTick = i === 0 ? head : tick(shoot), shootTick = tick(shoot), endTick = tick(shoot + dur);
              if (endTick <= shootTick)
                fail("SIMAI_RESOLUTION", "Slide is shorter than one tick", { token: branch });
              const idx = add(
                (i === 0 ? prefix(allBreak, allEx) : "CN") + p.kind,
                startTick,
                p.start,
                [shootTick - startTick, endTick - shootTick, p.end - 1],
                s,
                {
                  headlessMode: headless,
                  parent,
                  chainRoot: i === 0 ? records.length : root,
                  perSegmentTiming: perSegment
                }
              );
              if (i === 0) root = idx;
              shoot += dur;
            }
          }
          continue;
        }
        fail("UNSUPPORTED_SIMAI_NOTE", "Unknown or unsupported simai note", { token });
      }
  }
  if (!records.length) fail("SIMAI_EMPTY", "Selected simai chart contains no notes");
  const header = [
    "VERSION	0.00.00	1.04.00",
    "FES_MODE	0",
    "BPM_DEF	" + [defaultBpm, defaultBpm, defaultBpm, defaultBpm].join("	"),
    "MET_DEF	4	4",
    "RESOLUTION	" + resolution,
    "CLK_DEF	" + resolution
  ];
  for (const [t, value] of outputEvents)
    header.push(["BPM", Math.floor(t / resolution), t % resolution, value].join("	"));
  const normalized = normalizeMa2([...header, ...records].join("\n"), diagnostics);
  if (maxTimingErrorMs > 1e-4)
    diagnostics.push({
      severity: "info",
      code: "TIMING_QUANTIZATION",
      message: "MA2 quantization maximum error: " + maxTimingErrorMs.toFixed(6) + " ms"
    });
  return {
    ...normalized,
    metadata: {
      ...metadata,
      title: metadata.title || "Untitled",
      difficulty,
      simaiDifficulty: difficulty,
      bpm: defaultBpm,
      firstMs
    },
    noteOverrides: overrides,
    stats: { ...normalized.stats, sourceNoteCount, maxTimingErrorMs, simaiSlots: slots.length }
  };
}

// src/input/index.ts
var MAX_BYTES = 1024 * 1024;
function checkAbort(signal) {
  if (signal?.aborted) fail("ABORTED", "Chart preparation was aborted");
}
function resolveURL(raw, baseURL) {
  if (typeof raw !== "string" || !raw.trim()) fail("URL_REQUIRED", "Expected a non-empty URL");
  let url;
  try {
    url = new URL(raw, baseURL ?? globalThis.location?.href);
  } catch {
    fail("URL_INVALID", "Invalid URL; provide baseURL for relative URLs outside a page");
  }
  if (!["http:", "https:", "blob:", "data:"].includes(url.protocol))
    fail("URL_SCHEME", "Only HTTP(S), blob, and data URLs are supported");
  return url.href;
}
async function readText(source, spec) {
  checkAbort(spec.signal);
  if (typeof source === "string") return source;
  if (source instanceof Blob) {
    if (source.size > MAX_BYTES) fail("HOST_LIMIT", "Chart Blob exceeds 1 MiB");
    return decode(await source.arrayBuffer());
  }
  if (source && typeof source === "object" && "text" in source && typeof source.text === "string")
    return source.text;
  if (source && typeof source === "object" && "url" in source) {
    const url = resolveURL(source.url, spec.baseURL);
    let response;
    try {
      response = await fetch(url, { signal: spec.signal, credentials: "same-origin" });
    } catch (e) {
      checkAbort(spec.signal);
      fail("FETCH_FAILED", "Unable to fetch chart: " + String(e));
    }
    if (!response.ok) fail("FETCH_HTTP", "Chart request failed with HTTP " + response.status);
    if (Number(response.headers.get("content-length")) > MAX_BYTES)
      fail("HOST_LIMIT", "Chart response exceeds 1 MiB");
    if (!response.body) {
      const b = await response.arrayBuffer();
      if (b.byteLength > MAX_BYTES) fail("HOST_LIMIT", "Chart exceeds 1 MiB");
      return decode(b);
    }
    const reader = response.body.getReader(), chunks = [];
    let total = 0;
    try {
      for (; ; ) {
        const { value, done } = await reader.read();
        if (done) break;
        total += value.byteLength;
        if (total > MAX_BYTES) {
          await reader.cancel();
          fail("HOST_LIMIT", "Chart response exceeds 1 MiB");
        }
        chunks.push(value);
      }
    } catch (e) {
      if (e instanceof ChartInputError) throw e;
      checkAbort(spec.signal);
      fail("FETCH_FAILED", "Chart stream failed: " + String(e));
    } finally {
      reader.releaseLock();
    }
    const bytes = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }
    return decode(bytes);
  }
  fail("TEXT_SOURCE", "chart must be text, Blob/File, {text}, or {url}");
}
function decode(bytes) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    fail(
      "TEXT_ENCODING",
      "Chart bytes must be valid UTF-8; decode other encodings before calling prepare"
    );
  }
}
function pickMedia(values, label) {
  const present = values.filter((x) => x != null);
  if (present.length > 1) fail("MEDIA_AMBIGUOUS", "Specify only one " + label + " source");
  return present[0] ?? null;
}
function mediaURL(source, baseURL, owned) {
  if (source === null) return null;
  if (source instanceof Blob) {
    const url = URL.createObjectURL(source);
    owned.push(url);
    return url;
  }
  if (typeof source === "string") return resolveURL(source, baseURL);
  if (source && typeof source === "object" && "url" in source)
    return resolveURL(source.url, baseURL);
  return fail("MEDIA_SOURCE", "Media must be a Blob/File, URL string, or {url}");
}
async function prepare(spec) {
  if (!spec || typeof spec !== "object")
    fail("SPEC_REQUIRED", "prepare requires an input specification");
  if (spec.format !== "ma2" && spec.format !== "simai")
    fail("FORMAT_REQUIRED", "format must be ma2 or simai");
  const diagnostics = [], owned = [];
  try {
    const text = (await readText(spec.chart, spec)).replace(/^\uFEFF/, "");
    checkAbort(spec.signal);
    if (!text.trim() || text.length > MAX_BYTES)
      fail("HOST_LIMIT", "Chart must contain 1..1048576 characters");
    const result = spec.format === "ma2" ? normalizeMa2(text, diagnostics) : convertSimai(text, spec, diagnostics);
    const inputMeta = spec.metadata ?? {};
    if (typeof inputMeta !== "object" || Array.isArray(inputMeta))
      fail("METADATA", "metadata must be an object");
    const metadata = {
      title: "Untitled",
      difficulty: spec.difficulty ?? "",
      firstMs: 0,
      chartOffsetMs: 0,
      videoOffsetMs: 0,
      songId: 0,
      cueId: 0,
      ...result.metadata,
      ...inputMeta
    };
    metadata.title = String(metadata.title);
    metadata.difficulty = String(metadata.difficulty);
    if (!("chartOffsetMs" in inputMeta)) metadata.chartOffsetMs = result.metadata.firstMs ?? 0;
    if ("audioOffsetMs" in inputMeta) {
      const offset = numberIn(inputMeta.audioOffsetMs, -6e5, 6e5, "audioOffsetMs");
      if ("chartOffsetMs" in inputMeta && Number(inputMeta.chartOffsetMs) !== -offset)
        fail("OFFSET_AMBIGUOUS", "chartOffsetMs must equal -audioOffsetMs when both are provided");
      metadata.chartOffsetMs = -offset;
      diagnostics.push({
        severity: "warning",
        code: "LEGACY_AUDIO_OFFSET",
        message: "audioOffsetMs is a compatibility alias for -chartOffsetMs. Apply only chartOffsetMs in the player."
      });
    }
    metadata.chartOffsetMs = numberIn(metadata.chartOffsetMs, -6e5, 6e5, "chartOffsetMs");
    metadata.audioOffsetMs = -metadata.chartOffsetMs;
    metadata.videoOffsetMs = numberIn(metadata.videoOffsetMs, -6e5, 6e5, "videoOffsetMs");
    metadata.songId = integerIn(metadata.songId, 0, 2147483647, "songId");
    metadata.cueId = integerIn(metadata.cueId, 0, 2147483647, "cueId");
    const audio = pickMedia([spec.audio, spec.audioUrl], "audio"), movie = pickMedia([spec.video, spec.movie, spec.movieUrl], "video");
    const audioUrl = mediaURL(audio, spec.baseURL, owned), movieUrl = mediaURL(movie, spec.baseURL, owned);
    checkAbort(spec.signal);
    let disposed = false;
    return {
      schemaVersion: 1,
      sourceFormat: spec.format,
      ma2Text: result.ma2Text,
      noteOverrides: "noteOverrides" in result ? result.noteOverrides : [],
      metadata,
      audioUrl,
      movieUrl,
      media: { audioUrl, movieUrl, ownedUrls: [...owned] },
      diagnostics,
      stats: result.stats,
      get disposed() {
        return disposed;
      },
      dispose() {
        if (disposed) return;
        disposed = true;
        for (const url of owned) URL.revokeObjectURL(url);
        owned.length = 0;
      }
    };
  } catch (e) {
    for (const url of owned) URL.revokeObjectURL(url);
    throw e;
  }
}
var version = "1.0.0";
globalThis.ChartInput = Object.freeze({ prepare, ChartInputError, version });
export {
  ChartInputError,
  prepare,
  version
};
/*!
MIT License

Copyright (c) 2026 Lxns-Network

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
