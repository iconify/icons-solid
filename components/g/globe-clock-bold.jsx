import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/f9h3k1hvb.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="f9h3k1hvb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:globe-clock-bold"} {...others} />);
}

export default Component;
