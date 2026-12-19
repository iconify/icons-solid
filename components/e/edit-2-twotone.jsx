import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/huchwmb7m.css';
import '../../css/z/z4d5mzbpr.css';
import '../../css/r/rvfm02bjd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="huchwmb7m"/><path class="z4d5mzbpr"/><path class="rvfm02bjd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:edit-2-twotone"} {...others} />);
}

export default Component;
