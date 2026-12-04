import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/vxhrbns7t.css';

const viewBox = {"width":1543.929,"height":409.818};
const content = `<path class="vxhrbns7t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:vogue"} {...others} />);
}

export default Component;
