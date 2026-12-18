import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/ktv68h6lx.css';
import '../../css/l/lmuf-cb2a.css';
import '../../css/c/c7bo1wb4p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ktv68h6lx"/><circle class="lmuf-cb2a"/><path class="c7bo1wb4p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:emergency-exit"} {...others} />);
}

export default Component;
