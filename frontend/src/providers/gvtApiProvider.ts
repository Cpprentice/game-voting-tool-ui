import { GameApi, ImageApi, UserApi, VotingApi } from "@cpprentice/gvt-client-api";

import { getConfig, resetConfig } from "@/providers/settingProvider"

const config = getConfig();
let _gameApi: GameApi | null = null;
let _imageApi: ImageApi | null = null;
let _userApi: UserApi | null = null;
let _votingApi: VotingApi | null = null;

export function gameApi() {
    if (_gameApi === null) {
        _gameApi = new GameApi(getConfig());
    }
    return _gameApi;
}

export function imageApi() {
    if (_imageApi === null) {
        _imageApi = new ImageApi(getConfig());
    }
    return _imageApi;
}

export function userApi() {
    if (_userApi === null) {
        _userApi = new UserApi(getConfig());
    }
    return _userApi;
}

export function votingApi() {
    if (_votingApi === null) {
        _votingApi = new VotingApi(getConfig());
    }
    return _votingApi;
}

export function resetApis() {
    _userApi = null;
    _gameApi = null;
    _imageApi = null;
    _votingApi = null;
    resetConfig();
}

// export const gameApi = new GameApi(config);
// export const imageApi = new ImageApi(config);
// export const userApi = new UserApi(config);
// export const votingApi = new VotingApi(config);
