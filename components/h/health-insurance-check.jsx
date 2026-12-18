import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hcpv21buq.css';
import '../../css/h/hgmq58j-w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hcpv21buq"/><line x1="8.75" x2="15.25" y1="11.25" y2="11.25"/><path class="hgmq58j-w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:health-insurance-check"} {...others} />);
}

export default Component;
