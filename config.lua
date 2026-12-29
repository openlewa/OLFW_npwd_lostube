Config = {}

-- Bundled / local videos relative to this resource (nui://npwd_lostube/...).
Config.VideoFolder = 'videos/files/'
Config.ThumbnailFolder = 'videos/thumbnail/'

-- Optional catalog override (merged with scanned files / video_data JSON).
Config.CatalogFile = 'html/video_data/list.json'

-- Optional VLC / HTTP livestreams (client-local endpoints).
Config.Streams = {
    {
        id = 'news',
        title = 'Live: News',
        author = 'LostUbe Live',
        description = 'Local VLC news stream (requires VLC HTTP on the game client).',
        duration = 'LIVE',
        tags = { 'live', 'news' },
        url = 'http://127.0.0.1:8080',
        isStream = true,
    },
}

Config.EnableStreams = false
