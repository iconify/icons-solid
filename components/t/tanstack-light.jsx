import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/czy-bma8a.css';

const viewBox = {"width":64.04,"height":83.84};
const content = `<path class="czy-bma8a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:tanstack-light"} {...others} />);
}

export default Component;
