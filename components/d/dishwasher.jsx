import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p4q5wfb2d.css';
import '../../css/w/wmc31acss.css';
import '../../css/c/chpfp_bui.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="p4q5wfb2d"/><path class="wmc31acss"/><path class="chpfp_bui"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:dishwasher"} {...others} />);
}

export default Component;
