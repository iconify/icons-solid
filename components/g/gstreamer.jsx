import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wy9577onf.css';
import '../../css/n/nimp79szz.css';
import '../../css/x/x684ewb-b.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="wy9577onf"/><path class="nimp79szz"/><path class="x684ewb-b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:gstreamer"} {...others} />);
}

export default Component;
