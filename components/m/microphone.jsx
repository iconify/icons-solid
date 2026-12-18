import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sb6pk9_pi.css';
import '../../css/i/ifzq_4btz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="sb6pk9_pi"/><path class="ifzq_4btz"/><line x1="12" x2="12" y1="17.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:microphone"} {...others} />);
}

export default Component;
