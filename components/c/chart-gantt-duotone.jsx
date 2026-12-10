import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/go0p_lbkn.css';
import '../../css/z/z1m_1cnbz.css';

const viewBox = {"width":256,"height":256};
const content = `<g class="cuyn6tgcc"><path class="go0p_lbkn"/><path class="z1m_1cnbz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pullo:chart-gantt-duotone"} {...others} />);
}

export default Component;
