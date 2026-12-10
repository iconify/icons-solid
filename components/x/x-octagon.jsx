import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r1r6o6wzp.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="r1r6o6wzp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:x-octagon"} {...others} />);
}

export default Component;
