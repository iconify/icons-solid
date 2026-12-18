import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h2_fdacia.css';
import '../../css/v/vxgqtp5qn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h2_fdacia"/><path class="vxgqtp5qn"/><line x1="3.4" x2="5.65" y1="14.5" y2="15.5"/><line x1="20.6" x2="18.35" y1="14.5" y2="15.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pajamas"} {...others} />);
}

export default Component;
