import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3mu7wb4m.css';
import '../../css/m/mvj9hxb9h.css';
import '../../css/i/ift4eccxx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k3mu7wb4m"/><line x1="12" x2="15.5" y1="13" y2="8.75"/><circle class="mvj9hxb9h"/><rect class="ift4eccxx"/><line x1="10.5" x2="10.5" y1="15.5" y2="20"/><line x1="13.5" x2="13.5" y1="15.5" y2="20"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:odometer"} {...others} />);
}

export default Component;
