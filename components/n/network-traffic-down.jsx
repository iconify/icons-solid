import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ifpt6wnrx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ifpt6wnrx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:network-traffic-down"} {...others} />);
}

export default Component;
