import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g9a_q9ski.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="g9a_q9ski"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-audio-wave-2"} {...others} />);
}

export default Component;
