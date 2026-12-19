import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tqw0_bewj.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tqw0_bewj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:droplet-wave"} {...others} />);
}

export default Component;
