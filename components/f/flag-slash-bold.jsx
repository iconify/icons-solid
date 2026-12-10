import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uv8qoibhf.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="uv8qoibhf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:flag-slash-bold"} {...others} />);
}

export default Component;
