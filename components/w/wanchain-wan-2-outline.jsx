import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xlh5qeb3x.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xlh5qeb3x"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wanchain-wan-2-outline"} {...others} />);
}

export default Component;
