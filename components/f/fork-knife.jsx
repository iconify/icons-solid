import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d1qq7mbty.css';
import '../../css/t/tm4wlccsq.css';
import '../../css/m/mhvse0kbq.css';
import '../../css/o/o3gdhsofk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d1qq7mbty"/><path class="tm4wlccsq"/><path class="mhvse0kbq"/><path class="o3gdhsofk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:fork-knife"} {...others} />);
}

export default Component;
