RegisterNUICallback('npwd:lostube:getVideos', function(_, cb)
    local videos = lib.callback.await('npwd_lostube:server:getVideos', false) or {}
    cb({ status = 'ok', data = videos })
end)
