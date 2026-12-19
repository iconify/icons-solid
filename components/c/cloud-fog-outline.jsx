import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tv3t_rb9q.css';
import '../../css/q/qac_b8glr.css';
import '../../css/r/rj294kboe.css';
import '../../css/m/m5e4ylblh.css';
import '../../css/r/ry_n2qukp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="tv3t_rb9q"/><path class="qac_b8glr"/><path class="rj294kboe"/><path class="m5e4ylblh"/><path class="ry_n2qukp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:cloud-fog-outline"} {...others} />);
}

export default Component;
