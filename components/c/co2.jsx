import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mqw8uz7hw.css';
import '../../css/x/x-vx3s9rn.css';
import '../../css/y/yzp4hsbwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mqw8uz7hw"/><circle class="x-vx3s9rn"/><path class="yzp4hsbwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:co2"} {...others} />);
}

export default Component;
