import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xf732yzam.css';
import '../../css/t/t_i75ab4i.css';
import '../../css/r/riwnzh89k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xf732yzam"/><path class="t_i75ab4i"/><line x1="7" x2="12.6" y1="15" y2="15"/><circle class="riwnzh89k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coffee-maker"} {...others} />);
}

export default Component;
