import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gy7ni0pqd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gy7ni0pqd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:zigbee-logo-filled"} {...others} />);
}

export default Component;
