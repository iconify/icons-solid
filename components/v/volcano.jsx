import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hd215si2m.css';
import '../../css/t/t_2lkqbxb.css';
import '../../css/e/e0i6-ixvd.css';
import '../../css/r/rytgby83y.css';
import '../../css/m/mo_acslji.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/ts3357lio.css';
import '../../css/w/w5smjzozy.css';
import '../../css/u/ug_wxv_8b.css';
import '../../css/x/xwx_0xb_g.css';

const viewBox = {"width":24,"height":24};
const content = `<defs><path id="SVGUGBEXcfC" class="hd215si2m"/></defs><g class="t_2lkqbxb"><path class="e0i6-ixvd wm-shadow"/><path class="rytgby83y"/><path class="mo_acslji"/><use href="#SVGUGBEXcfC" class="d2kvgvbvc"/><path class="ts3357lio"/><use href="#SVGUGBEXcfC" class="d2kvgvbvc"/><path class="w5smjzozy"/><path class="ug_wxv_8b wm-shine"/><path class="wm-deco xwx_0xb_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:volcano"} {...others} />);
}

export default Component;
