import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jy6v7eb4r.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/g/g6tt4h42f.css';
import '../../css/j/jz-cj855y.css';
import '../../css/z/z7biyfbac.css';
import '../../css/r/rkew9wbwi.css';
import '../../css/p/pcw4ug0ot.css';

const viewBox = {"width":512,"height":512};
const content = `<defs><clipPath id="SVGIm7SndZc"><path class="jy6v7eb4r"/></clipPath></defs><g clip-path="url(#SVGIm7SndZc)" class="d2kvgvbvc"><path class="g6tt4h42f"/><path class="jz-cj855y"/><path class="z7biyfbac"/><path class="rkew9wbwi"/><path class="pcw4ug0ot"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:lr-1x1"} {...others} />);
}

export default Component;
