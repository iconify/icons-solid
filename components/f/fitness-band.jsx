import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vtyhrrbkt.css';
import '../../css/r/rmxh82d-g.css';
import '../../css/h/h82yxyb4g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vtyhrrbkt"/><path class="rmxh82d-g"/><path class="h82yxyb4g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fitness-band"} {...others} />);
}

export default Component;
