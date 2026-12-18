import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i0mdj0lrg.css';
import '../../css/p/p1g75vb7i.css';
import '../../css/p/p58jc71wr.css';
import '../../css/i/i7f0c9eyb.css';
import '../../css/b/bgpihdcen.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="i0mdj0lrg"/><path class="p1g75vb7i"/><rect class="p58jc71wr"/><circle class="i7f0c9eyb"/><circle class="bgpihdcen"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:koala"} {...others} />);
}

export default Component;
