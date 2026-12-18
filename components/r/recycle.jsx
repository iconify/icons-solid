import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/g6hccsbzf.css';
import '../../css/k/k1_frob-j.css';
import '../../css/p/pif2xe2lu.css';
import '../../css/q/q56gnjbes.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="g6hccsbzf"/><path class="k1_frob-j"/><path class="pif2xe2lu"/><path class="q56gnjbes"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:recycle"} {...others} />);
}

export default Component;
