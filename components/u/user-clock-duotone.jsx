import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mrn48-tqd.css';
import '../../css/y/ypt0nhb4w.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="mrn48-tqd"/><path class="ypt0nhb4w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:user-clock-duotone"} {...others} />);
}

export default Component;
