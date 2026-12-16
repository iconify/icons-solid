import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/a/a9vkqabok.css';
import '../../css/r/r4509t42k.css';
import '../../css/a/ae8rm7b1q.css';
import '../../css/s/slka5fbkb.css';
import '../../css/c/cy48_iuhg.css';
import '../../css/e/eum_dnm2s.css';
import '../../css/l/lyg_uiw_z.css';
import '../../css/k/kzuaw6a9j.css';
import '../../css/w/w_zx28bfb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="a9vkqabok wm-shadow"/><path class="r4509t42k"/><path class="ae8rm7b1q"/><path class="slka5fbkb"/><path class="cy48_iuhg"/><path class="eum_dnm2s"/><path class="lyg_uiw_z wm-shine"/><path class="kzuaw6a9j wm-deco"/><path class="w_zx28bfb wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:file-scan"} {...others} />);
}

export default Component;
