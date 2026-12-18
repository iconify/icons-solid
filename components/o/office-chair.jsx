import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i_rz3acxf.css';
import '../../css/d/d8hwxtbrr.css';
import '../../css/e/epswyijkh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="i_rz3acxf"/><line x1="12" x2="12" y1="10.5" y2="12.5"/><rect class="d8hwxtbrr"/><line x1="12" x2="12" y1="15.5" y2="18.5"/><path class="epswyijkh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:office-chair"} {...others} />);
}

export default Component;
