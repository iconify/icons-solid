import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wqx69xb7r.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/j/jboryub1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wqx69xb7r"/><circle class="k5cuun4bu"/><path class="jboryub1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pruning-shears"} {...others} />);
}

export default Component;
