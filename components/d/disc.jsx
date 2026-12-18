import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/n9cn84zpn.css';
import '../../css/y/y_l2wyb_w.css';
import '../../css/t/tl2ko1pkd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="n9cn84zpn"/><path class="y_l2wyb_w"/><path class="tl2ko1pkd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:disc"} {...others} />);
}

export default Component;
