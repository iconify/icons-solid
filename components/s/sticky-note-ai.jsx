import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/v0_1z_-am.css';
import '../../css/z/z3zaln6cs.css';
import '../../css/v/vki8hvbzo.css';
import '../../css/i/iref20bfi.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="v0_1z_-am"/><path class="z3zaln6cs"/><path class="vki8hvbzo"/><path class="iref20bfi"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sticky-note-ai"} {...others} />);
}

export default Component;
