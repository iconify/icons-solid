import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zotb_0j-s.css';
import '../../css/q/q4l6am6yl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zotb_0j-s"/><path class="q4l6am6yl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:trending-up"} {...others} />);
}

export default Component;
