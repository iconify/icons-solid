import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/y/yc31a-r4p.css';
import '../../css/c/coa9gtb4z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="yc31a-r4p"/><path class="coa9gtb4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:xrp-xrp-twotone"} {...others} />);
}

export default Component;
