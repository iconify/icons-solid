import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvg121b4e.css';
import '../../css/k/k_b-n4bio.css';
import '../../css/u/u1xu1vcuf.css';
import '../../css/n/nrk73ib5c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nvg121b4e"/><path class="k_b-n4bio"/><path class="u1xu1vcuf"/><path class="nrk73ib5c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:file-sliders"} {...others} />);
}

export default Component;
