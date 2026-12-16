import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m1d1t-3hc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m1d1t-3hc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:monitor-check-gloss"} {...others} />);
}

export default Component;
