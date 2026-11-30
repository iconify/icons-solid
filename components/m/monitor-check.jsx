import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yl648yb_g.css';
import '../../css/b/b11z6f3yd.css';
import '../../css/m/mcm2vrbsa.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path class="yl648yb_g"/><path class="b11z6f3yd"/><path class="mcm2vrbsa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:monitor-check"} {...others} />);
}

export default Component;
