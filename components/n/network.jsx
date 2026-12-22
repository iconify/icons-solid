import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/j924j0bbk.css';
import '../../css/u/uvz1r6b1r.css';
import '../../css/y/yrndnabye.css';
import '../../css/m/mg17i7flo.css';
import '../../css/s/swyea-2od.css';
import '../../css/h/h94ys7ubj.css';
import '../../css/p/pxp3w_n1u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="j924j0bbk"/><path class="uvz1r6b1r"/><path class="yrndnabye"/><path class="mg17i7flo"/><path class="swyea-2od"/><path class="h94ys7ubj"/><path class="pxp3w_n1u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:network"} {...others} />);
}

export default Component;
