import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/j/j2nt178kg.css';
import '../../css/p/p3y5ophhm.css';
import '../../css/s/s73ylbbjz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="j2nt178kg"/><path class="p3y5ophhm"/><path class="s73ylbbjz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-chart-pie"} {...others} />);
}

export default Component;
