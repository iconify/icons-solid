import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fexp0celr.css';
import '../../css/t/t3q15dodw.css';
import '../../css/l/l5iyg5bpp.css';
import '../../css/m/m8z3z_gvu.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fexp0celr"/><path class="t3q15dodw"/><path class="l5iyg5bpp"/><path class="m8z3z_gvu"/><path class="uhylgybmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:calendar-circle-broken"} {...others} />);
}

export default Component;
