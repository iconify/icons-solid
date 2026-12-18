import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jbaxwsbqn.css';
import '../../css/f/fv0piaciw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jbaxwsbqn"/><path class="fv0piaciw"/><line x1="9.75" x2="12" y1="12.5" y2="12.5"/><line x1="9.75" x2="12" y1="16" y2="16"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:protein-shaker"} {...others} />);
}

export default Component;
