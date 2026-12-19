import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/o/ombcfwb7x.css';
import '../../css/z/zgqld3bty.css';
import '../../css/j/j54id0-dh.css';
import '../../css/d/dbux5obow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="ombcfwb7x"/><path class="zgqld3bty"/><path class="j54id0-dh"/><path class="dbux5obow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:polyswarm-nct-twotone"} {...others} />);
}

export default Component;
