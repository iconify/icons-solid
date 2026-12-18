import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/igbu0_glu.css';
import '../../css/u/ungw48i5h.css';
import '../../css/i/i7f0c9eyb.css';
import '../../css/b/bgpihdcen.css';
import '../../css/y/yu9il7bdq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="igbu0_glu"/><path class="ungw48i5h"/><circle class="i7f0c9eyb"/><circle class="bgpihdcen"/><circle class="yu9il7bdq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:skunk"} {...others} />);
}

export default Component;
