import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/f7nb0x_zb.css';
import '../../css/s/sczn9zb6c.css';
import '../../css/w/w4e_p7dld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="f7nb0x_zb"/><path class="sczn9zb6c"/><path class="w4e_p7dld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wand-sparkles"} {...others} />);
}

export default Component;
