import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/r273opbnn.css';
import '../../css/i/iq7c02bsp.css';
import '../../css/x/xmwbxldlp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="r273opbnn"/><circle class="iq7c02bsp"/><path class="xmwbxldlp"/><line x1="12" x2="12" y1="16" y2="20.75"/><line x1="8.5" x2="15.5" y1="20.75" y2="20.75"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fan"} {...others} />);
}

export default Component;
