import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pq251oqkl.css';
import '../../css/x/xy1h-zq0k.css';
import '../../css/d/dl5z3sbxo.css';
import '../../css/f/fx05sjbwb.css';
import '../../css/d/dvcrl0bxx.css';
import '../../css/p/pbwdasb7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="pq251oqkl"/><circle class="xy1h-zq0k"/><circle class="dl5z3sbxo"/><circle class="fx05sjbwb"/><path class="dvcrl0bxx"/><line x1="18.5" x2="16" y1="16.5" y2="14"/><line x1="15.5" x2="15.5" y1="10" y2="6"/><rect class="pbwdasb7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rover"} {...others} />);
}

export default Component;
