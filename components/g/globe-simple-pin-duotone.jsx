import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pmojb8viu.css';
import '../../css/h/h2rjl3k6i.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="pmojb8viu"/><path class="h2rjl3k6i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:globe-simple-pin-duotone"} {...others} />);
}

export default Component;
