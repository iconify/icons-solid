import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/si_g8ptjq.css';
import '../../css/o/ooid8zbud.css';
import '../../css/k/k3-o-g84c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="si_g8ptjq"/><path class="ooid8zbud"/><path class="k3-o-g84c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:save"} {...others} />);
}

export default Component;
