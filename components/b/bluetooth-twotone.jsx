import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wlvdu8-bv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wlvdu8-bv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bluetooth-twotone"} {...others} />);
}

export default Component;
