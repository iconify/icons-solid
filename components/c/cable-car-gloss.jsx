import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y_9hn1h9u.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-k y_9hn1h9u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:cable-car-gloss"} {...others} />);
}

export default Component;
