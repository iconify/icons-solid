import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nbk05b36b.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/w921cxfks.css';
import '../../css/b/b-sv7fb9v.css';
import '../../css/k/kkqnxv5fb.css';
import '../../css/w/w0_rhic0n.css';
import '../../css/t/tsyfptb6h.css';
import '../../css/b/bppc-7bdq.css';
import '../../css/k/kirz3bbxc.css';

const viewBox = {"width":640,"height":480};
const content = `<defs><clipPath id="SVGSJkC5dXi"><path class="nbk05b36b"/></clipPath></defs><g clip-path="url(#SVGSJkC5dXi)" transform="scale(.9375)" class="d2kvgvbvc"><path class="w921cxfks"/><path class="b-sv7fb9v"/><path class="kkqnxv5fb"/><path class="w0_rhic0n"/><path class="tsyfptb6h"/><path class="bppc-7bdq"/><path class="kirz3bbxc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:km-4x3"} {...others} />);
}

export default Component;
