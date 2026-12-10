import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rculqzb_i.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="rculqzb_i"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:map-pin-star-fill"} {...others} />);
}

export default Component;
