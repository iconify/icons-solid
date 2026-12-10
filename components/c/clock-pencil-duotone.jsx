import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/g8z94tbme.css';
import '../../css/z/zpfpthbvo.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="g8z94tbme"/><path class="zpfpthbvo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:clock-pencil-duotone"} {...others} />);
}

export default Component;
