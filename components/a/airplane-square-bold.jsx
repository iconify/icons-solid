import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/imhw-cjdu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="imhw-cjdu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:airplane-square-bold"} {...others} />);
}

export default Component;
