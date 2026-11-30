import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/c0dp1z1iz.css';
import '../../css/f/fz-v0sr0z.css';
import '../../css/y/y2re1lzcj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="c0dp1z1iz"/><path class="fz-v0sr0z"/><path class="y2re1lzcj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:route"} {...others} />);
}

export default Component;
