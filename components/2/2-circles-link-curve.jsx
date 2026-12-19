import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/oris8_zmb.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="oris8_zmb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:2-circles-link-curve"} {...others} />);
}

export default Component;
