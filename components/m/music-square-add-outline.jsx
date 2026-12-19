import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/k684xdexn.css';
import '../../css/k/k2vwrib6y.css';
import '../../css/k/kzu_k7xmm.css';
import '../../css/w/wm3e9-v1i.css';
import '../../css/h/h_cm74m9u.css';
import '../../css/s/s8uk03bgk.css';
import '../../css/p/p54x-hb9k.css';
import '../../css/j/jaz7j9b6g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="k684xdexn"/><path class="k2vwrib6y"/><path class="kzu_k7xmm"/><path class="wm3e9-v1i"/><path class="h_cm74m9u"/><path class="s8uk03bgk"/><path class="p54x-hb9k"/><path class="jaz7j9b6g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-add-outline"} {...others} />);
}

export default Component;
