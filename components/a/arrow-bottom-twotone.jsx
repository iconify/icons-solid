import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/neyp6pkzd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="neyp6pkzd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-bottom-twotone"} {...others} />);
}

export default Component;
