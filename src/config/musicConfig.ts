import type { MusicPlayerConfig } from "../types/musicConfig";

// 音乐播放器配置
export const musicPlayerConfig: MusicPlayerConfig = {
	// 是否在导航栏显示音乐播放器入口
	showInNavbar: true,

	// 是否在侧边栏显示音乐播放器组件
	showInSidebar: true,

	// 使用方式："meting" 使用 Meting API，"local" 使用本地音乐列表
	mode: "local",

	// 默认音量 (0-1)
	volume: 0.7,

	// 播放模式：'list'=列表循环, 'one'=单曲循环, 'random'=随机播放
	playMode: "one",

	// 是否显启用歌词
	showLyrics: true,

	// Meting API 配置
	meting: {
		// Meting API 地址
		// 默认使用官方 API，也可以使用自定义 API
		api: "https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id&r=:r",
		// 音乐平台：netease=网易云音乐, tencent=QQ音乐, kugou=酷狗音乐, xiami=虾米音乐, baidu=百度音乐
		server: "netease",
		// 类型：song=单曲, playlist=歌单, album=专辑, search=搜索, artist=艺术家
		type: "playlist",
		// 歌单/专辑/单曲 ID 或搜索关键词
		id: "10046455237",
		// 认证 token（可选）
		auth: "",
		// 备用 API 配置（当主 API 失败时使用）
		fallbackApis: [
			"https://api.injahow.cn/meting/?server=:server&type=:type&id=:id",
			"https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id",
		],
	},

	// 本地音乐配置（当 mode 为 'local' 时使用）
	// 1. 支持传入歌词文件的路径
	// lrc: "/assets/music/lrc/使一颗心免于哀伤-哼唱.lrc",
	// 2. 或者直接填入歌词字符串内容
	// lrc: "[00:00.00]歌词内容...",
	local: {
		playlist: [
			{
				name: "旅叶知微·大合唱版",
				artist: "进栈检票",
				url: "/assets/music/旅叶知微·大合唱版 - 进栈检票.flac",
				cover: "/assets/music/cover/150876579_p0.png",
				lrc: "/assets/music/旅叶知微·大合唱版 - 进栈检票.lrc", 
			},
		    {
                name: "盛夏日记",
                artist: "纳西妲",
                url: "/assets/music/盛夏日记.flac",
                cover: "/assets/music/cover/OIP.webp",
                lrc: "", // 有歌词就填LRC文件路径或歌词字符串，没有就留空
            },
		
		 {
                name: "后来我们的爱",
                artist: "纳西妲",
                url: "/assets/music/后来我们的爱.flac",
                cover: "/assets/music/cover/OIP-C.webp",
                lrc: "", // 有歌词就填LRC文件路径或歌词字符串，没有就留空
		
			},

            {
				name: "夙愿 Longing Wish",
				artist: "墨墨",
				url: "/assets/music/夙愿 Longing Wish.wav",
				cover: "/assets/music/cover/3.png",
				lrc: "",
			},

            {
				name: "이진아 - Target for love",
				artist: "이진아",
				url: "https://nahidanana.de5.net/file/music/1796013908041_이진아_-_Target_for_love.mp3",
				cover: "https://nahidanana.de5.net/file/music/1796014041355_109951167830494143.webp",
				lrc: "https://nahidanana.de5.net/file/music/1796013919875_이진아_-_Target_for_love.lrc",
			},




		],
	},
};
