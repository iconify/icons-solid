import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/db4n6fw1g.css';
import '../../css/i/i95wzknpg.css';
import '../../css/m/ml8wdibqe.css';
import '../../css/d/d67f0gb-o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="db4n6fw1g"/><line x1="7.5" x2="20.5" y1="5.5" y2="5.5"/><circle class="i95wzknpg"/><line x1="7.5" x2="20.5" y1="11" y2="11"/><circle class="ml8wdibqe"/><path class="d67f0gb-o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:access-log"} {...others} />);
}

export default Component;
