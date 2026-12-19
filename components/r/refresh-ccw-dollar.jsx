import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipso_6cvu.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ipso_6cvu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:refresh-ccw-dollar"} {...others} />);
}

export default Component;
