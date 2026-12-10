import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/capn74bys.css';
import '../../css/q/qdwggob5i.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="capn74bys"/><path class="qdwggob5i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:envelope-plus-duotone"} {...others} />);
}

export default Component;
