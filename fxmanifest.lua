fx_version 'cerulean'
game 'gta5'
-- NPWD loads this app inside its own NUI, so Enhanced strict mode would block the callbacks.
nui_callback_strict_mode 'false'

name 'npwd_lostube'
author 'openlewa'
description 'LostUbe video player as NPWD phone app'
version '1.0.0'
lua54 'yes'

shared_script '@ox_lib/init.lua'
shared_script 'config.lua'
client_script 'client/client.lua'
server_script 'server/server.lua'

ui_page 'web/dist/index.html'

files {
    'web/dist/index.html',
    'web/dist/**/*',
    'html/video_data/*.json',
    'videos/files/*.*',
    'videos/thumbnail/*.*',
}

dependencies {
    'npwd',
    'ox_lib',
}
