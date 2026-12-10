import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o2um4w71y.css';
import '../../css/c/cskobvbzu.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="o2um4w71y"/><path class="cskobvbzu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:globe-pin-duotone"} {...others} />);
}

export default Component;
