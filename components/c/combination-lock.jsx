import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oxde09anm.css';
import '../../css/r/rr-rg2m7r.css';
import '../../css/h/h6u7xnb3k.css';
import '../../css/v/vn5lckqem.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oxde09anm"/><path class="rr-rg2m7r"/><path class="h6u7xnb3k"/><path class="vn5lckqem"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:combination-lock"} {...others} />);
}

export default Component;
