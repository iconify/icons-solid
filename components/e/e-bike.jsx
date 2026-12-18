import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iq1vsubog.css';
import '../../css/t/te__5gjyp.css';
import '../../css/u/ureye96no.css';
import '../../css/y/y1s7ynbfp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="iq1vsubog"/><circle class="te__5gjyp"/><path class="ureye96no"/><line x1="11.5" x2="8.25" y1="16.5" y2="7.75"/><line x1="18" x2="14.5" y1="16.5" y2="7.75"/><line x1="7" x2="9.75" y1="7.75" y2="7.75"/><line x1="13" x2="15.75" y1="7.75" y2="7.75"/><path class="y1s7ynbfp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:e-bike"} {...others} />);
}

export default Component;
