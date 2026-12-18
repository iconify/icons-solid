import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v3cy_rbgs.css';
import '../../css/d/dxebddcvd.css';
import '../../css/j/jdeagc59s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v3cy_rbgs"/><rect class="dxebddcvd"/><rect class="jdeagc59s"/><line x1="10.75" x2="13.25" y1="11.5" y2="11.5"/><line x1="4.32" x2="6.75" y1="11.5" y2="11.5"/><line x1="17.25" x2="19.68" y1="11.5" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:swim-cap"} {...others} />);
}

export default Component;
