import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iatx385-g.css';
import '../../css/x/xn6e38btf.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/p/pzho6vrsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="iatx385-g"/><circle class="xn6e38btf"/><circle class="k5cuun4bu"/><circle class="pzho6vrsz"/><line x1="7" x2="7" y1="3.5" y2="6"/><line x1="12" x2="12" y1="3.5" y2="6"/><line x1="17" x2="17" y1="3.5" y2="6"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:led-strip"} {...others} />);
}

export default Component;
