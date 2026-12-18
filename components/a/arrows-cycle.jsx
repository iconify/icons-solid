import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qic2gemcg.css';
import '../../css/u/u2r_hsiae.css';
import '../../css/g/gxz2m4boe.css';
import '../../css/s/s6clicnsp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qic2gemcg"/><path class="u2r_hsiae"/><path class="gxz2m4boe"/><path class="s6clicnsp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrows-cycle"} {...others} />);
}

export default Component;
