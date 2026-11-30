import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r6y4l0x8h.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r6y4l0x8h"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:uptime-kuma-logo"} {...others} />);
}

export default Component;
