import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gw6mnjb6q.css';
import '../../css/p/ph0g1uwgl.css';
import '../../css/l/l7j7y3bma.css';
import '../../css/v/vnjocdbga.css';
import '../../css/e/e3qpqfb1y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="gw6mnjb6q"/><rect class="ph0g1uwgl"/><line x1="4.75" x2="19.25" y1="16" y2="16"/><circle class="l7j7y3bma"/><circle class="vnjocdbga"/><circle class="e3qpqfb1y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arcade-machine"} {...others} />);
}

export default Component;
