import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/p_o5tndbi.css';
import '../../css/m/mz9k5829f.css';
import '../../css/n/nf-9ffrfu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="p_o5tndbi"/><rect class="mz9k5829f"/><path class="nf-9ffrfu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:olive-oil"} {...others} />);
}

export default Component;
