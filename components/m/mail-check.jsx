import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mfa_6vbck.css';
import '../../css/p/pnsb4zi6b.css';
import '../../css/s/saa0bxhgk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mfa_6vbck"/><path class="pnsb4zi6b"/><path class="saa0bxhgk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-check"} {...others} />);
}

export default Component;
