import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r1gxkr80b.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="r1gxkr80b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:globe-pin-light"} {...others} />);
}

export default Component;
