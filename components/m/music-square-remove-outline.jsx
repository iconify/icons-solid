import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/w/wdw58nb-a.css';
import '../../css/k/k2vwrib6y.css';
import '../../css/h/ho5v0cb_k.css';
import '../../css/w/wm3e9-v1i.css';
import '../../css/h/h_cm74m9u.css';
import '../../css/m/mkhxwgb0i.css';
import '../../css/p/pti_8pame.css';
import '../../css/l/lmh4l08-k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="wdw58nb-a"/><path class="k2vwrib6y"/><path class="ho5v0cb_k"/><path class="wm3e9-v1i"/><path class="h_cm74m9u"/><path class="mkhxwgb0i"/><path class="pti_8pame"/><path class="lmh4l08-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-remove-outline"} {...others} />);
}

export default Component;
