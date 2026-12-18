import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgsljg3me.css';
import '../../css/w/wnka7bwtl.css';
import '../../css/b/bpdk1ibgf.css';
import '../../css/j/j4o85uo4p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xgsljg3me"/><path class="wnka7bwtl"/><path class="bpdk1ibgf"/><path class="j4o85uo4p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:avatar-add"} {...others} />);
}

export default Component;
