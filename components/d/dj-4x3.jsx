import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cl3sx8bsx.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/z8nqk1bey.css';
import '../../css/u/u_j5jlb2k.css';
import '../../css/p/pd0z_fbuy.css';
import '../../css/m/mjpfcmb-h.css';

const viewBox = {"width":640,"height":480};
const content = `<defs><clipPath id="SVGCN404cPG"><path class="cl3sx8bsx"/></clipPath></defs><g clip-path="url(#SVGCN404cPG)" transform="translate(37.5)scale(.94)" class="d2kvgvbvc"><path class="z8nqk1bey"/><path class="u_j5jlb2k"/><path class="pd0z_fbuy"/><path class="mjpfcmb-h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:dj-4x3"} {...others} />);
}

export default Component;
