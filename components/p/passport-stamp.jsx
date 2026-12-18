import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n5jpltwdt.css';
import '../../css/u/uts61l3nc.css';
import '../../css/s/si4hlkocs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n5jpltwdt"/><line x1="7.25" x2="13.75" y1="7" y2="7"/><line x1="7.25" x2="11.25" y1="10.5" y2="10.5"/><circle class="uts61l3nc"/><path class="si4hlkocs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:passport-stamp"} {...others} />);
}

export default Component;
