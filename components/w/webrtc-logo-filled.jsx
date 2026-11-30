import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ecitqboxa.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ecitqboxa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:webrtc-logo-filled"} {...others} />);
}

export default Component;
