import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rjbkziboi.css';

const viewBox = {"width":2176,"height":831,"left":40};
const content = `<path class="rjbkziboi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:spacexai-dark"} {...others} />);
}

export default Component;
