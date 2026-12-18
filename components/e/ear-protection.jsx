import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/ohio4f_xg.css';
import '../../css/m/m7uyiob6o.css';
import '../../css/g/gbew6og0x.css';
import '../../css/w/woq_ttb9t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ohio4f_xg"/><path class="m7uyiob6o"/><rect class="gbew6og0x"/><rect class="woq_ttb9t"/><line x1="5.75" x2="5.75" y1="14.75" y2="18"/><line x1="18.25" x2="18.25" y1="14.75" y2="18"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ear-protection"} {...others} />);
}

export default Component;
