import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mcqwtac6a.css';
import '../../css/j/juvlf4icn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mcqwtac6a"/><rect class="juvlf4icn"/><line x1="11" x2="11" y1="10" y2="15"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:condom"} {...others} />);
}

export default Component;
