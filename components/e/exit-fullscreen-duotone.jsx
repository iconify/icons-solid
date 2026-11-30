import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vxcsewbgr.css';
import '../../css/s/sbhi6xvou.css';
import '../../css/p/pil88_5au.css';
import '../../css/e/eb5ukk_oh.css';
import '../../css/v/vxk290bjn.css';
import '../../css/q/qwf561xeg.css';
import '../../css/k/kl_dtlb3u.css';
import '../../css/y/y9llkhiki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vxcsewbgr"/><path class="sbhi6xvou"/><path class="pil88_5au"/><path class="eb5ukk_oh"/><path class="vxk290bjn"/><path class="qwf561xeg"/><path class="kl_dtlb3u"/><path class="y9llkhiki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:exit-fullscreen-duotone"} {...others} />);
}

export default Component;
