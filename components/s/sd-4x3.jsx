import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nbk05b36b.css';
import '../../css/n/nv9qcacyl.css';
import '../../css/z/z4stmcc_h.css';
import '../../css/y/yblqqubut.css';
import '../../css/o/olhy5zbmo.css';
import '../../css/w/w-kfylbhz.css';

const viewBox = {"width":640,"height":480};
const content = `<defs><clipPath id="SVGSJkC5dXi"><path class="nbk05b36b"/></clipPath></defs><g clip-path="url(#SVGSJkC5dXi)" transform="scale(.9375)" class="nv9qcacyl"><path class="z4stmcc_h"/><path class="yblqqubut"/><path class="olhy5zbmo"/><path class="w-kfylbhz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sd-4x3"} {...others} />);
}

export default Component;
