import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/voii_obio.css';
import '../../css/o/owio6qjcn.css';
import '../../css/p/phu59ildd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="voii_obio"/><rect class="owio6qjcn"/><line x1="9.5" x2="14.5" y1="14.5" y2="14.5"/><circle class="phu59ildd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:intercom"} {...others} />);
}

export default Component;
