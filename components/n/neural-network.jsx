import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/mq6o3j02e.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="mq6o3j02e"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:neural-network"} {...others} />);
}

export default Component;
