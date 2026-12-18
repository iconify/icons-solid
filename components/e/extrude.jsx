import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zsccjlmeh.css';
import '../../css/m/mw0y2ebsj.css';
import '../../css/h/hj3gyvb8c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zsccjlmeh"/><path class="mw0y2ebsj"/><line x1="12" x2="12" y1="12.75" y2="3.5"/><path class="hj3gyvb8c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:extrude"} {...others} />);
}

export default Component;
