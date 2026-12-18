import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/juvgoabmr.css';
import '../../css/g/g1ax1jp1q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="juvgoabmr"/><line x1="10.75" x2="15.5" y1="11" y2="7.4"/><path class="g1ax1jp1q"/><line x1="3" x2="8" y1="18.5" y2="18.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:air-quality"} {...others} />);
}

export default Component;
