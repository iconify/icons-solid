import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/v/v54b7ibsq.css';
import '../../css/q/q6synmocd.css';
import '../../css/x/xzb0r6bhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="v54b7ibsq"/><path class="q6synmocd"/><path class="xzb0r6bhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:speaker-broken"} {...others} />);
}

export default Component;
