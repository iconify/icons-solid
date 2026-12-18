import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m44-zibdy.css';
import '../../css/o/omd2f5_kl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="m44-zibdy"/><path class="omd2f5_kl"/><line x1="4.25" x2="4.25" y1="6" y2="11.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sandal"} {...others} />);
}

export default Component;
