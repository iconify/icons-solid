import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wm633_z8b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm633_z8b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:hand-swipe-right"} {...others} />);
}

export default Component;
