import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/p/psxollhmi.css';
import '../../css/m/mhd7egbrb.css';
import '../../css/a/a-e7nm5ri.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="psxollhmi"/><path class="mhd7egbrb"/><path class="a-e7nm5ri"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:speedometer-twotone"} {...others} />);
}

export default Component;
