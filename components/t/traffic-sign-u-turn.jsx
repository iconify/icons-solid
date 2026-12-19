import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/i-vu2ddms.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="i-vu2ddms"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:traffic-sign-u-turn"} {...others} />);
}

export default Component;
