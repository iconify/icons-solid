import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ivl2zibid.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ivl2zibid"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:traffic-sign-left"} {...others} />);
}

export default Component;
