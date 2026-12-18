import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xf23byb-r.css';
import '../../css/d/dsgbmqbbg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="xf23byb-r"/><path class="dsgbmqbbg"/><line x1="10.5" x2="10.5" y1="5.75" y2="6.25"/><line x1="13.5" x2="13.5" y1="5.75" y2="6.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:usb"} {...others} />);
}

export default Component;
