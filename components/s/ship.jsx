import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zgex-1q2x.css';
import '../../css/r/rkfae2wlq.css';
import '../../css/p/pp0iqkblu.css';
import '../../css/o/ou8_i9boj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zgex-1q2x"/><path class="rkfae2wlq"/><path class="pp0iqkblu"/><path class="ou8_i9boj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ship"} {...others} />);
}

export default Component;
