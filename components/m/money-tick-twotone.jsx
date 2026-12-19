import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vs_6zcyca.css';
import '../../css/v/vdj3-3bfs.css';
import '../../css/k/kz1r_bb-l.css';
import '../../css/n/nnx1-ac8j.css';
import '../../css/d/dgc7y3mck.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vs_6zcyca"/><path class="vdj3-3bfs"/><path class="kz1r_bb-l"/><path class="nnx1-ac8j"/><path class="dgc7y3mck"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:money-tick-twotone"} {...others} />);
}

export default Component;
