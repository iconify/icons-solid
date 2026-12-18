import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/d/d834ud7jv.css';
import '../../css/w/w_jznn4wg.css';
import '../../css/l/lee10kbzc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="d834ud7jv"/><path class="w_jznn4wg"/><path class="lee10kbzc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tv"} {...others} />);
}

export default Component;
