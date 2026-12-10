import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h-12-o7-l.css';
import '../../css/v/v2djzb-9g.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="h-12-o7-l"/><path class="v2djzb-9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:globe-europe-duotone"} {...others} />);
}

export default Component;
