import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/orlwl8-au.css';

const viewBox = {"width":256,"height":256};
const content = `<path class="orlwl8-au"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:tambourine-thin"} {...others} />);
}

export default Component;
