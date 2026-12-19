import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wvmqxl5zq.css';
import '../../css/a/a-ltxxo4b.css';
import '../../css/w/w41v91rbt.css';
import '../../css/k/k3luiondr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="wvmqxl5zq"/><path class="a-ltxxo4b"/><path class="w41v91rbt"/><path class="k3luiondr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:educare-ekt-twotone"} {...others} />);
}

export default Component;
