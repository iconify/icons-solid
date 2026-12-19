import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qu2nhqhif.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="qu2nhqhif"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:justify-content-space-around"} {...others} />);
}

export default Component;
