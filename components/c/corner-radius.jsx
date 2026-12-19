import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p7nv4sk7d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="p7nv4sk7d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:corner-radius"} {...others} />);
}

export default Component;
