import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/in-e4h-er.css';

const viewBox = {"width":458,"height":218};
const content = `<path class="in-e4h-er"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:gmm-grammy"} {...others} />);
}

export default Component;
