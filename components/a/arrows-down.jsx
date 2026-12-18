import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bqx_kveco.css';
import '../../css/h/hkf58vx9p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="7" x2="7" y1="4" y2="20"/><path class="bqx_kveco"/><line x1="17" x2="17" y1="4" y2="20"/><path class="hkf58vx9p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-down"} {...others} />);
}

export default Component;
