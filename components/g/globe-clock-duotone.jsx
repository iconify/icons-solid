import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s4loe0bnw.css';
import '../../css/c/cgji0xbxf.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="s4loe0bnw"/><path class="cgji0xbxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:globe-clock-duotone"} {...others} />);
}

export default Component;
