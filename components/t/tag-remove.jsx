import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/i/i1wo1ab4u.css';
import '../../css/j/j06awobqi.css';
import '../../css/x/xraunw90m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="i1wo1ab4u"/><path class="j06awobqi"/><path class="xraunw90m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tag-remove"} {...others} />);
}

export default Component;
