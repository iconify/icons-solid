import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/d/d1-63ob8i.css';
import '../../css/i/iyp_1kjhm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="d1-63ob8i"/><path class="iyp_1kjhm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-normal-twotone"} {...others} />);
}

export default Component;
