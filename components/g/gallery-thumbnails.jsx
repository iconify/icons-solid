import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vgdp-x22w.css';
import '../../css/q/qnstkfeye.css';
import '../../css/t/t_nu_ebnh.css';
import '../../css/r/rhb_rzxjb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vgdp-x22w"/><path class="qnstkfeye"/><path class="t_nu_ebnh"/><path class="rhb_rzxjb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gallery-thumbnails"} {...others} />);
}

export default Component;
