import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/keo5smpta.css';
import '../../css/f/fnuofog1e.css';
import '../../css/k/kz9qc0sgp.css';
import '../../css/o/ofw_rqavy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="keo5smpta"/><path class="fnuofog1e"/><circle class="kz9qc0sgp"/><path class="ofw_rqavy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:human-in-the-loop"} {...others} />);
}

export default Component;
