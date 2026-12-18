import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xgsljg3me.css';
import '../../css/w/wnka7bwtl.css';
import '../../css/k/kuc17vibm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xgsljg3me"/><path class="wnka7bwtl"/><path class="kuc17vibm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:avatar-check"} {...others} />);
}

export default Component;
