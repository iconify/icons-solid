import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pe9f45ixf.css';
import '../../css/o/oe1t7bb7k.css';
import '../../css/r/rn_vxzb6l.css';
import '../../css/o/o4m6-ddsf.css';
import '../../css/v/vtljtablb.css';
import '../../css/i/ikwe8yb5z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pe9f45ixf"/><path class="oe1t7bb7k"/><path class="rn_vxzb6l"/><path class="o4m6-ddsf"/><path class="vtljtablb"/><path class="ikwe8yb5z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:clock-fading"} {...others} />);
}

export default Component;
