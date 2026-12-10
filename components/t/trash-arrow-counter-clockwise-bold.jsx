import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fcjpq8bnp.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="fcjpq8bnp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:trash-arrow-counter-clockwise-bold"} {...others} />);
}

export default Component;
