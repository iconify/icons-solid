import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/e/e0ywig_gn.css';
import '../../css/z/z-i3pfbyj.css';
import '../../css/i/iy_spjpin.css';
import '../../css/b/b2llvzblk.css';
import '../../css/s/sgc7y5flf.css';
import '../../css/w/wp7x8qkor.css';
import '../../css/b/b29fo5bjy.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGzGrRudfo" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="e0ywig_gn"/></mask><mask id="SVGHGw77dLd" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="z-i3pfbyj"/><path class="iy_spjpin"/></mask><clipPath id="SVGpegydcvt" clipPathUnits="userSpaceOnUse"><path class="b2llvzblk"/></clipPath></defs><g mask="url(#SVGzGrRudfo)"><path class="sgc7y5flf"/></g><g clip-path="url(#SVGpegydcvt)" mask="url(#SVGzGrRudfo)"><path class="wp7x8qkor"/></g><g mask="url(#SVGHGw77dLd)"><path class="b29fo5bjy"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:van"} {...others} />);
}

export default Component;
