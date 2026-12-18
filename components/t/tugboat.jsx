import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xl6usmbgj.css';
import '../../css/f/frpy-xfnx.css';
import '../../css/j/j9cyu4s2i.css';
import '../../css/v/vvt1cbb2j.css';
import '../../css/j/j3bekibux.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xl6usmbgj"/><path class="frpy-xfnx"/><line x1="11" x2="16" y1="9.25" y2="9.25"/><path class="j9cyu4s2i"/><circle class="vvt1cbb2j"/><circle class="j3bekibux"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tugboat"} {...others} />);
}

export default Component;
