import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q3_463y0k.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q3_463y0k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-trend-down-bold"} {...others} />);
}

export default Component;
