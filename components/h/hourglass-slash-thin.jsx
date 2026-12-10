import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j_nr0nb4d.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="j_nr0nb4d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:hourglass-slash-thin"} {...others} />);
}

export default Component;
