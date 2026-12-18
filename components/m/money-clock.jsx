import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/e0y-u0byc.css';
import '../../css/m/m8zyuwz4s.css';
import '../../css/h/h7wqe9wcf.css';
import '../../css/v/vth2ff_wg.css';
import '../../css/z/za85lxbfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="e0y-u0byc"/><path class="m8zyuwz4s"/><path class="h7wqe9wcf"/><path class="vth2ff_wg"/><path class="za85lxbfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:money-clock"} {...others} />);
}

export default Component;
