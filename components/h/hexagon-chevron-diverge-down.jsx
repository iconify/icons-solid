import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uq9jslbjk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="uq9jslbjk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:hexagon-chevron-diverge-down"} {...others} />);
}

export default Component;
