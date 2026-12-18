import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xfc_ojboe.css';
import '../../css/q/q2r8nvtxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xfc_ojboe"/><path class="q2r8nvtxp"/><line x1="18" x2="18" y1="7" y2="13.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:global-warming"} {...others} />);
}

export default Component;
