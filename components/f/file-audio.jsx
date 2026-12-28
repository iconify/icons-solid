import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yqhzndb8n.css';
import '../../css/g/gp-25c_gb.css';
import '../../css/o/oeyi3sbhz.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="yqhzndb8n"/><path class="gp-25c_gb"/><path class="oeyi3sbhz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:file-audio"} {...others} />);
}

export default Component;
