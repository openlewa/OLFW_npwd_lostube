local cachedVideos = nil

local function resourceFile(path)
    return LoadResourceFile(GetCurrentResourceName(), path)
end

local function nuiUrl(relativePath)
    if not relativePath or relativePath == '' then return nil end
    if relativePath:find('^https?://') or relativePath:find('^nui://') then
        return relativePath
    end
    relativePath = relativePath:gsub('^/+', '')
    return ('https://cfx-nui-%s/%s'):format(GetCurrentResourceName(), relativePath)
end

local function decodeJson(raw)
    if not raw or raw == '' then return nil end
    local ok, data = pcall(json.decode, raw)
    if ok then return data end
    return nil
end

local function normalizeEntry(entry, index)
    if type(entry) ~= 'table' then return nil end

    local filename = entry.filename or entry.source or entry.file or entry.url
    if not filename then return nil end

    local id = entry.id or entry.title or ('video_' .. tostring(index))
    id = tostring(id):lower():gsub('%s+', '_')

    return {
        id = id,
        title = entry.title or id,
        author = entry.author or 'Unknown',
        description = entry.description or '',
        duration = entry.duration or '00:00',
        tags = entry.tags or {},
        url = nuiUrl(filename) or filename,
        thumbnail = entry.thumbnail and nuiUrl(entry.thumbnail) or nil,
        isStream = entry.isStream == true,
    }
end

local function buildCatalog()
    local videos = {}
    local raw = resourceFile(Config.CatalogFile or 'html/video_data/list.json')
    local list = decodeJson(raw)

    if type(list) == 'table' then
        for i = 1, #list do
            local row = normalizeEntry(list[i], i)
            if row then
                videos[#videos + 1] = row
            end
        end
    end

    if Config.EnableStreams and type(Config.Streams) == 'table' then
        for i = 1, #Config.Streams do
            local stream = Config.Streams[i]
            if type(stream) == 'table' and stream.url then
                videos[#videos + 1] = {
                    id = stream.id or ('stream_' .. i),
                    title = stream.title or ('Stream ' .. i),
                    author = stream.author or 'Live',
                    description = stream.description or '',
                    duration = stream.duration or 'LIVE',
                    tags = stream.tags or { 'live' },
                    url = stream.url,
                    thumbnail = stream.thumbnail,
                    isStream = true,
                }
            end
        end
    end

    return videos
end

local function getVideos()
    if not cachedVideos then
        cachedVideos = buildCatalog()
    end
    return cachedVideos
end

lib.callback.register('npwd_lostube:server:getVideos', function()
    return getVideos()
end)

AddEventHandler('onResourceStart', function(resource)
    if resource ~= GetCurrentResourceName() then return end
    cachedVideos = buildCatalog()
end)
