import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/t0tmpr_vg.css';
import '../../css/h/hxd63tb1m.css';
import '../../css/y/ykkzccckc.css';
import '../../css/l/lh1kl-qxn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="t0tmpr_vg"/><path class="hxd63tb1m"/><path class="ykkzccckc"/><path class="lh1kl-qxn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trade-outline"} {...others} />);
}

export default Component;
