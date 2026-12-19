import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/ww9j_up2d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ww9j_up2d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:calendar-time-corner"} {...others} />);
}

export default Component;
