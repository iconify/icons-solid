import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nvfhklbzo.css';
import '../../css/d/dv-4gxb7i.css';
import '../../css/c/c0dp1z1iz.css';
import '../../css/f/fz-v0sr0z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nvfhklbzo"/><path class="dv-4gxb7i"/><path class="c0dp1z1iz"/><path class="fz-v0sr0z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:git-compare-arrows"} {...others} />);
}

export default Component;
