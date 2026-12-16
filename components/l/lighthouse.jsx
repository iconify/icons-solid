import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/xrg-mdb2e.css';
import '../../css/v/vlo0dbbxh.css';
import '../../css/n/ntel9s5gu.css';
import '../../css/p/p2vqa2bmn.css';
import '../../css/w/wlkuu2tay.css';
import '../../css/z/zlse5vbkk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="xrg-mdb2e"/><path class="vlo0dbbxh wm-shine"/><path class="ntel9s5gu wm-k"/><path class="p2vqa2bmn wm-a"/><path class="wlkuu2tay wm-s"/><path class="wm-deco zlse5vbkk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:lighthouse"} {...others} />);
}

export default Component;
