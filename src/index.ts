import { Context, h, Schema } from "koishi";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawn } from "node:child_process";
import { readFile, rm } from "node:fs/promises";
import { } from 'koishi-plugin-ffmpeg'

export const name = "ncm-bot";


export interface Config {
}
export const Config: Schema<Config> = Schema.object({})
declare module 'koishi' {
  // interface Tables {
  //   quote: quote
  // }
}

// export interface quote {
// id: number
// content_url: string
// author: string
// createdAt: Date
// }
export const inject = {
  required: ['ffmpeg'],
}

const radarAreaMap: Record<string, string> = {
  "全国": "ACHN",
  "华北": "ANCN",
  "东北": "ANEC",
  "华东": "AECN",
  "华中": "ACCN",
  "华南": "ASCN",
  "西南": "ASWC",
  "西北": "ANWC",
  "大兴": "AZ9010",
  "海坨山": "AZ9024",
  "塘沽": "AZ9220",
  "宝坻": "AZ9025",
  "石家庄": "AZ9311",
  "张家口": "AZ9313",
  "承德": "AZ9314",
  "秦皇岛": "AZ9335",
  "沧州": "AZ9317",
  "邯郸": "AZ9310",
  "太原": "AZ9351",
  "临汾": "AZ9357",
  "大同": "AZ9352",
  "长治": "AZ9355",
  "吕梁": "AZ9358",
  "五寨": "AZ9350",
  "鄂尔多斯": "AZ9477",
  "呼和浩特": "AZ9471",
  "赤峰": "AZ9476",
  "海拉尔": "AZ9470",
  "通辽": "AZ9475",
  "临河": "AZ9478",
  "锡林郭勒": "AZ9020",
  "满洲里": "AZ9021",
  "集宁": "AZ9474",
  "锡林浩特": "AZ9479",
  "阿尔山": "AZ9023",
  "巴林左旗": "AZ9026",
  "沈阳": "AZ9240",
  "营口": "AZ9417",
  "大连": "AZ9411",
  "朝阳": "AZ9421",
  "葫芦岛": "AZ9429",
  "长春": "AZ9431",
  "白城": "AZ9436",
  "白山": "AZ9439",
  "辽源": "AZ9437",
  "延吉": "AZ9433",
  "松原": "AZ9438",
  "吉林": "AZ9432",
  "哈尔滨": "AZ9451",
  "齐齐哈尔": "AZ9452",
  "佳木斯": "AZ9454",
  "绥化": "AZ9455",
  "加格达奇": "AZ9457",
  "黑河": "AZ9456",
  "伊春": "AZ9458",
  "宝清": "AZ9469",
  "牡丹江": "AZ9453",
  "建三江": "AZ9085",
  "九三": "AZ9084",
  "黑瞎子岛": "AZ9012",
  "大庆": "AZ9459",
  "青浦": "AZ9002",
  "南汇": "AZ9210",
  "南京": "AZ9250",
  "南通": "AZ9513",
  "盐城": "AZ9515",
  "徐州": "AZ9516",
  "连云港": "AZ9518",
  "常州": "AZ9519",
  "淮安": "AZ9517",
  "泰州": "AZ9523",
  "宿迁": "AZ9527",
  "杭州": "AZ9571",
  "宁波": "AZ9574",
  "温州": "AZ9577",
  "舟山": "AZ9580",
  "金华": "AZ9579",
  "衢州": "AZ9570",
  "台州": "AZ9576",
  "湖州": "AZ9572",
  "龙泉": "AZ9045",
  "丽水": "AZ9578",
  "绍兴": "AZ9575",
  "临安": "AZ9040",
  "文城": "AZ9044",
  "嵊泗": "AZ9041",
  "合肥": "AZ9551",
  "马鞍山": "AZ9555",
  "阜阳": "AZ9558",
  "蚌埠": "AZ9552",
  "安庆": "AZ9556",
  "黄山": "AZ9559",
  "铜陵": "AZ9562",
  "宣城": "AZ9563",
  "长乐": "AZ9591",
  "厦门": "AZ9592",
  "泉州": "AZ9595",
  "建阳": "AZ9599",
  "三明": "AZ9598",
  "龙岩": "AZ9597",
  "漳州": "AZ9596",
  "宁德": "AZ9593",
  "南昌": "AZ9791",
  "吉安": "AZ9796",
  "赣州": "AZ9797",
  "九江": "AZ9792",
  "上饶": "AZ9793",
  "宜春": "AZ9795",
  "抚州": "AZ9794",
  "景德镇": "AZ9798",
  "济南": "AZ9531",
  "烟台": "AZ9535",
  "临沂": "AZ9539",
  "滨州": "AZ9543",
  "青岛": "AZ9532",
  "泰山": "AZ9538",
  "荣成": "AZ9631",
  "潍坊": "AZ9536",
  "聊城": "AZ9635",
  "济宁": "AZ9537",
  "商丘": "AZ9370",
  "郑州": "AZ9371",
  "南阳": "AZ9377",
  "洛阳": "AZ9379",
  "濮阳": "AZ9393",
  "驻马店": "AZ9396",
  "三门峡": "AZ9398",
  "平顶山": "AZ9375",
  "信阳": "AZ9376",
  "武汉": "AZ9270",
  "宜昌": "AZ9717",
  "恩施": "AZ9718",
  "十堰": "AZ9719",
  "荆州": "AZ9716",
  "随州": "AZ9722",
  "神农架": "AZ9060",
  "襄阳": "AZ9710",
  "黄冈": "AZ9713",
  "长沙": "AZ9731",
  "常德": "AZ9736",
  "郴州": "AZ9735",
  "永州": "AZ9746",
  "岳阳": "AZ9730",
  "邵阳": "AZ9739",
  "怀化": "AZ9745",
  "张家界": "AZ9744",
  "湘潭": "AZ9732",
  "衡阳": "AZ9734",
  "娄底": "AZ9738",
  "株洲": "AZ9733",
  "益阳": "AZ9737",
  "湘西": "AZ9743",
  "上川岛": "AZ9750",
  "广州": "AZ9200",
  "韶关": "AZ9751",
  "梅州": "AZ9753",
  "阳江": "AZ9662",
  "汕头": "AZ9754",
  "深圳": "AZ9755",
  "湛江": "AZ9759",
  "河源": "AZ9762",
  "汕尾": "AZ9660",
  "肇庆": "AZ9758",
  "连州": "AZ9763",
  "桂林": "AZ9773",
  "柳州": "AZ9772",
  "南宁": "AZ9771",
  "百色": "AZ9776",
  "河池": "AZ9778",
  "北海": "AZ9779",
  "梧州": "AZ9774",
  "玉林": "AZ9775",
  "防城港": "AZ9770",
  "贺州": "AZ9780",
  "崇左": "AZ9075",
  "海口": "AZ9898",
  "三亚": "AZ9070",
  "三沙": "AZ9071",
  "东方": "AZ9072",
  "万宁": "AZ9073",
  "重庆": "AZ9230",
  "万州": "AZ9090",
  "黔江": "AZ9091",
  "永川": "AZ9092",
  "涪陵": "AZ9093",
  "成都": "AZ9280",
  "红原": "AZ9837",
  "巴中": "AZ9827",
  "宜宾": "AZ9831",
  "绵阳": "AZ9816",
  "南充": "AZ9817",
  "西昌": "AZ9834",
  "广元": "AZ9839",
  "达州": "AZ9818",
  "乐山": "AZ9833",
  "康定": "AZ9836",
  "雅安": "AZ9835",
  "贵阳": "AZ9851",
  "遵义": "AZ9852",
  "铜仁": "AZ9856",
  "兴义": "AZ9859",
  "毕节": "AZ9857",
  "黔东南": "AZ9855",
  "都匀": "AZ9854",
  "六盘水": "AZ9858",
  "榕江": "AZ9096",
  "习水": "AZ9094",
  "务川": "AZ9095",
  "曲靖": "AZ9874",
  "红河哈尼族彝族自治州": "AZ9873",
  "昆明": "AZ9871",
  "德宏": "AZ9692",
  "昭通": "AZ9870",
  "文山": "AZ9876",
  "思茅": "AZ9879",
  "丽江": "AZ9888",
  "大理": "AZ9872",
  "西双版纳傣族自治州": "AZ9691",
  "临沧": "AZ9883",
  "怒江": "AZ9886",
  "拉萨": "AZ9891",
  "林芝": "AZ9894",
  "日喀则": "AZ9892",
  "那曲": "AZ9896",
  "西安": "AZ9290",
  "榆林": "AZ9912",
  "安康": "AZ9915",
  "延安": "AZ9911",
  "汉中": "AZ9916",
  "宝鸡": "AZ9917",
  "商洛": "AZ9914",
  "渭南": "AZ9913",
  "定边": "AZ9922",
  "兰州": "AZ9931",
  "临夏": "AZ9930",
  "西峰": "AZ9934",
  "张掖": "AZ9936",
  "天水": "AZ9938",
  "嘉峪关": "AZ9937",
  "甘南": "AZ9941",
  "陇南": "AZ9939",
  "定西": "AZ9932",
  "西宁": "AZ9971",
  "海北": "AZ9970",
  "海南州": "AZ9974",
  "玉树藏族自治州": "AZ9976",
  "黄南藏族自治州": "AZ9973",
  "银川": "AZ9951",
  "固原": "AZ9954",
  "吴忠": "AZ9953",
  "塔城": "AZ9901",
  "巴里坤": "AZ9031",
  "乌鲁木齐": "AZ9991",
  "克里米亚": "AZ9990",
  "库尔勒": "AZ9996",
  "阿克苏": "AZ9997",
  "伊宁": "AZ9999",
  "石河子": "AZ9993",
  "喀什": "AZ9998",
  "奎屯": "AZ9080",
  "和田": "AZ9903",
  "五家渠": "AZ9081",
  "图木舒克": "AZ9082",
  "塔斯尔海": "AZ9083",
};


export async function apply(ctx: Context, config: Config) {

  ctx.command('雷达图 <location> ', "地区雷达图").action(async ({ session }, location) => {
    console.log(location);
    if (!session) return "error"
    let location_data: string
    switch (location) {
      case "地区":
        return "当前可查询地区有：全国、华北、东北、上海"

      case undefined:
        location_data = "全国"
        break;

      case "全国":
        location_data = "全国"
        break;

      default:
        location_data = location
        break;
    }
    console.log(location_data);
    if (!radarAreaMap[location_data]) {
      return "没有找到该地区的雷达图编码"
    }
    const imageURL = await getNmcRadarImageURL(location_data)

    if (imageURL != "没有找到雷达图") {
      await session.send("已找到雷达图")
      await session.send(h('img', { src: imageURL }))
    } else {
      await session.send(imageURL)
    }
  })
  ctx.command('雷达动图 <location> ', "地区雷达动图").action(async ({ session }, location) => {
    console.log(location);
    if (!session) return "error"
    let location_data: string
    switch (location) {
      case "地区":
        return "当前可查询地区有：全国、华北、东北、上海"

      case undefined:
        location_data = "全国"
        break;

      case "全国":
        location_data = "全国"
        break;

      default:
        location_data = location
        break;
    }
    console.log(location_data);
    if (!radarAreaMap[location_data]) {
      return "没有找到该地区的雷达图编码"
    }
    const Gifbuffer = await getNmcRadarGifBuffer(location_data, session, ctx)
    if (Buffer.isBuffer(Gifbuffer)) {
      await session.send(h.image(Gifbuffer, "image/gif"))
    }
  })
  // ctx.command('云图 <location> ', "云图").action(async ({ session }) => { })
}
async function getNmcRadarImageURL(location: string): Promise<string> {

  const data = new Date();
  const result = `${data.getUTCFullYear()}${String(data.getUTCMonth() + 1).padStart(2, "0")}${String(data.getUTCDate()).padStart(2, "0")}${String(data.getUTCHours()).padStart(2, "0")}${String(Math.floor(data.getUTCMinutes() / 6) * 6).padStart(2, "0")}`
  let now_date = new Date(); // 当前时间
  for (let i = 0; i < 60; i++) { // 最多回退60帧
    // 向下取整到1分钟
    now_date = new Date(Math.floor(now_date.getTime() / (1 * 60 * 1000)) * (1 * 60 * 1000));

    // console.log(now_date);

    const y = now_date.getUTCFullYear();
    const m = String(now_date.getUTCMonth() + 1).padStart(2, "0");
    const day = String(now_date.getUTCDate()).padStart(2, "0");

    const pathDate = `${y}/${m}/${day}`;

    const time =
      `${y}` +
      `${m}` +
      `${day}` +
      `${String(now_date.getUTCHours()).padStart(2, "0")}` +
      `${String(now_date.getUTCMinutes()).padStart(2, "0")}`;

    // console.log(pathDate);


    const url =
      `https://image.nmc.cn/product/${pathDate}/RDCP/` +
      `SEVP_AOC_RDCP_SLDAS3_ECREF_${radarAreaMap[location]}_L88_PI_${time}00000.PNG`;
    // console.log(url);
    const res = await fetch(url, {
      method: "HEAD"
    });
    if (res.ok) {
      console.log(`获取到"${time}"的云图`);
      return url;
    }

    // 回退6分钟
    // console.log(url);
    now_date = new Date(now_date.getTime() - 1 * 60 * 1000);
  }
  return "没有找到雷达图";
}
async function getNmcRadarGifBuffer(location: string, session: any, ctx: Context): Promise<Buffer | undefined> {
  await session.send("正在生成动图，请稍等...")
  const tempDir = await mkdtemp(join(tmpdir(), "gif-"));
  const data = new Date();
  const result = `${data.getUTCFullYear()}${String(data.getUTCMonth() + 1).padStart(2, "0")}${String(data.getUTCDate()).padStart(2, "0")}${String(data.getUTCHours()).padStart(2, "0")}${String(Math.floor(data.getUTCMinutes() / 6) * 6).padStart(2, "0")}`
  let now_date = new Date(); // 当前时间
  let getimage = 0
  let filename = ""
  let urllist: string[] = []
  let fileindex = 0;
  try {
    for (let i = 0; i < 120; i++) { // 最多回退120帧


      // 向下取整到1分钟
      now_date = new Date(Math.floor(now_date.getTime() / (1 * 60 * 1000)) * (1 * 60 * 1000));
      const y = now_date.getUTCFullYear();
      const m = String(now_date.getUTCMonth() + 1).padStart(2, "0");
      const day = String(now_date.getUTCDate()).padStart(2, "0");

      const pathDate = `${y}/${m}/${day}`;


      const time =
        `${y}` +
        `${m}` +
        `${day}` +
        `${String(now_date.getUTCHours()).padStart(2, "0")}` +
        `${String(now_date.getUTCMinutes()).padStart(2, "0")}`;




      const url =
        `https://image.nmc.cn/product/${pathDate}/RDCP/` +
        `SEVP_AOC_RDCP_SLDAS3_ECREF_${radarAreaMap[location]}_L88_PI_${time}00000.PNG`;
      // console.log(`尝试获取${url}`);
      // console.log(url);
      const res = await fetch(url, {
        method: "HEAD"
      });
      if (res.ok) {
        console.log(`获取到"${time}"的云图`);
        getimage += 1
        urllist.push(url)
        if (getimage >= 50) {
          break;
        }
      }

      // 回退1分钟
      // console.log(url);
      now_date = new Date(now_date.getTime() - 1 * 60 * 1000);
    }
    if (getimage !== 0) {
      urllist.reverse();
      console.log(`已获取到${getimage}张雷达图，正在下载...`);
      // console.debug(urllist);
      for (const url of urllist) {
        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`下载失败：${url}`);
        }

        const buffer = Buffer.from(await res.arrayBuffer());
        const filePath = join(
          tempDir,
          `${String(fileindex).padStart(4, "0")}.png`
        );
        await writeFile(filePath, buffer);
        // console.log(`已保存为：${filePath}`);
        fileindex++;
      }
      return await makeGif(ctx, tempDir)
    }
    if (getimage === 0) {
      await session.send("生成动图失败");
      return undefined;
    }
    return undefined;
  } finally {
    await rm(tempDir, {
      recursive: true,
      force: true,
    });
  }
}
async function makeGif(ctx: Context, tempDir: string): Promise<Buffer> {

  const output = join(tempDir, "output.gif");

  await ctx.ffmpeg
    .builder()
    .input(join(tempDir, "%04d.png"))
    .inputOption("-framerate", "10")
    .run("file", output);


  const buffer = await readFile(output);

  return buffer;
}