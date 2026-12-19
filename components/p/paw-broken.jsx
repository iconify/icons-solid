import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pf85kxboy.css';
import '../../css/q/q80y2acmk.css';
import '../../css/x/x0-s-vb_k.css';
import '../../css/l/lxjj_qbwc.css';
import '../../css/y/y9umc3b8y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path pathLength="100" class="pf85kxboy"/><path class="q80y2acmk"/><path class="x0-s-vb_k"/><path class="lxjj_qbwc"/><path class="y9umc3b8y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:paw-broken"} {...others} />);
}

export default Component;
