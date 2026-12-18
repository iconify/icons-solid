import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r48pxtbdx.css';
import '../../css/j/j58h9_egw.css';
import '../../css/f/fiv9-rbxa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="r48pxtbdx"/><line x1="3" x2="7.5" y1="15.25" y2="15.25"/><path class="j58h9_egw"/><circle class="fiv9-rbxa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nail-clipper"} {...others} />);
}

export default Component;
