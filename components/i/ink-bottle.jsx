import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vb0owj15o.css';
import '../../css/v/v73pmwv2r.css';
import '../../css/g/gk4wdpb6l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="vb0owj15o"/><rect class="v73pmwv2r"/><path class="gk4wdpb6l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ink-bottle"} {...others} />);
}

export default Component;
