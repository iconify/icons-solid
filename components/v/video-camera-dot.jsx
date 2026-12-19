import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/ukt4-0bwf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ukt4-0bwf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:video-camera-dot"} {...others} />);
}

export default Component;
