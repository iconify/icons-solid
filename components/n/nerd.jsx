import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/j/jlv4sjffn.css';
import '../../css/d/dw4juccrw.css';
import '../../css/n/n6y2j3bam.css';
import '../../css/i/i4zc6-wts.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="jlv4sjffn"/><circle class="dw4juccrw"/><line x1="10.75" x2="13.25" y1="9.75" y2="9.75"/><path class="n6y2j3bam"/><path class="i4zc6-wts"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:nerd"} {...others} />);
}

export default Component;
