export type Product = {
  id: string;
  name: string;
  cup: "A" | "B" | "C" | "D";
  type: string;
  price: number; // toman
  img: string;
};

// mock data, will be replaced by api
export const featuredProducts: Product[] = [
  {
    id: "1",
    name: "نیم‌تنه توری آوا",
    cup: "B",
    type: "فنردار",
    price: 1280000,
    img: "https://lh3.googleusercontent.com/aida/ALJJyrBCg-KnyF4RPTu_ny98FwwyMkE31Nz5Zn05I3stV0t4BSIypmO9CIK1crdVhAHr5lzovZq1oloiMS-69PhDwCpZHCjM7dEHlfPaT42n79KsSOl9LLfJ-VMG2f1kUPrrX-i1YNeo8NYPA8qtzvvsJG-qPcQzEiJpjseEu8UO6NkpWG_jsGxAcZGbaL1kFnViIRrhyaePzplrAzfp6puQ8QPFHwWw2Fyi7vJvH-RbrgE1w5J-zBUxBQF0fIr_oQ",
  },
  {
    id: "2",
    name: "سوتین بدون درز ژیلا",
    cup: "B",
    type: "اسفنجی",
    price: 960000,
    img: "https://lh3.googleusercontent.com/aida/ALJJyrD1UcHuPF5lf5RuCWvo2_I4DGLDeFAwVM370KYZDhxetvg3vwTHeuiE84MXJFD7cFuMWs5HmcQYi19wHJpaWH-CnnbpjziusUnpv3z1I56MMHes7_BI-ap8c2ALDLuN-j679MeMH8yPzaD63nqBfz5J1-F1Pzl8_U1NL5nDvoYf04VVHlGeV_V-pazoG591-jX_L2TNdGWeNSJEXTxP9CkAZASusyDnzTwd3-Kip1jtyDz2AMQUJHFSK12Q",
  },
  {
    id: "3",
    name: "ست توری عروسکی یاس",
    cup: "C",
    type: "توری",
    price: 1640000,
    img: "https://lh3.googleusercontent.com/aida/ALJJyrC9keYyvVn61DwSkLO8spQu_tVDHvAkRCuVIB-wyDB11APRvSNRF7n-R_2REa2tGHTfmqJxgbfYANHUCABToMFIB2MVWYqZnzzNjZADpyYBetVU1gMqtM-QACMyAhXkZXeGZ3mWKEKbfIPnH5pvRUAiuWBtsXol6ATmo02LYHxGHqqcldOFwmtiexpXQbS3r711ym3cN8fEmFpV7H5r5ykVKuMTv7A9rpaA1Ny4wu3q4HB428ZpPlYcRA",
  },
  {
    id: "4",
    name: "سوتین ابریشمی ماهور",
    cup: "A",
    type: "بدون فنر",
    price: 1120000,
    img: "https://lh3.googleusercontent.com/aida/ALJJyrA5HDZSVeDnlqQCkq2jXoFf1qzY7NSh6XcB9wQ3BRxBgG_kDa51FQvV7CjsHfV4PkK1371gz5-jW08j89qr3zn34iL02KENQg4Yp3A8dv-eo6Of6IJ4bqOlkhd4M2b9Rib-k2vHTPlpDCswgP70rXa8Lz1L0obhUHjzbZqCMOOr9Du3JErM9finruroMWgk5g7EuvKN8gFhSr7s9lZDf38ths8httynhgS38oeZrR4t2wH3ihw1c_Igr3kw",
  },
  {
    id: "5",
    name: "سوتین دانتل نسرین",
    cup: "D",
    type: "فنردار",
    price: 1350000,
    img: "https://lh3.googleusercontent.com/aida/ALJJyrBgPjM7HM8IpDjBDV6rjXPwdDcWWw4FArK40JFj7n0sOd0WOe69AvTcLvTEYK8ZRY4qVy4oYMGIQpVQH_yYFezi032eemUnPr-4JQhAqGA0NpqkHw0CYDsIVBtsJ_7gzWRJup0-Dw31cpuEOPWFI6-ZVqBKLM0f3MMOxWiZect4BddP1L0ohg_X2dkHBsHTapZ1T7WeX9q87DuAdfpPVOJt38-vasLWKSm4yoTqcRtVjgtp2L-Fmkri4r6Xb71q",
  },
];
