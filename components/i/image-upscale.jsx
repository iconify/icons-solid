import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/x/xxbp8zb0j.css';
import '../../css/x/xrudjobxt.css';
import '../../css/c/ckmwcw7-h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="xxbp8zb0j"/><path class="xrudjobxt"/><path class="ckmwcw7-h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:image-upscale"} {...others} />);
}

export default Component;
