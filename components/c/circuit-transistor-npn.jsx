import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/trp2z-byq.css';
import '../../css/v/vnubhmbeq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="trp2z-byq"/><path class="vnubhmbeq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:circuit-transistor-npn"} {...others} />);
}

export default Component;
