import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u1hc6ibwc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="u1hc6ibwc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:square-align-horiz-cr"} {...others} />);
}

export default Component;
