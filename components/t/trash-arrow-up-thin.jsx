import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g_jlfq2km.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="g_jlfq2km"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:trash-arrow-up-thin"} {...others} />);
}

export default Component;
