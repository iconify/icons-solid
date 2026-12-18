import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/akgulqb6y.css';
import '../../css/n/no-xaab-v.css';
import '../../css/y/ygej9y0gk.css';
import '../../css/e/eowxxobpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="akgulqb6y"/><circle class="no-xaab-v"/><rect class="ygej9y0gk"/><path class="eowxxobpo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cash-envelope"} {...others} />);
}

export default Component;
