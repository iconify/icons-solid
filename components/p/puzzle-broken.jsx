import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipxvpptzn.css';

const viewBox = {"width":24,"height":24};
const content = `<path pathLength="100" class="ipxvpptzn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:puzzle-broken"} {...others} />);
}

export default Component;
