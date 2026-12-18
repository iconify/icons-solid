import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rpgoq2q0t.css';
import '../../css/d/dxt4vubhn.css';
import '../../css/o/oe7_p91vm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><line x1="5.5" x2="18.5" y1="4" y2="4"/><path class="rpgoq2q0t"/><circle class="dxt4vubhn"/><path class="oe7_p91vm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:puppet"} {...others} />);
}

export default Component;
