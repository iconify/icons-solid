import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/uwfeeebuj.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/n6ya7y-9l.css';
import '../../css/u/up_4i-oxu.css';
import '../../css/b/bm4iy94an.css';
import '../../css/n/nd6nhgvad.css';
import '../../css/j/j9tl64bsz.css';

const viewBox = {"width":512,"height":512};
const content = `<defs><clipPath id="SVGk9ZNfeJQ"><path class="uwfeeebuj"/></clipPath></defs><g clip-path="url(#SVGk9ZNfeJQ)" transform="translate(-104.2 .2)scale(.68714)" class="d2kvgvbvc"><path class="n6ya7y-9l"/><path class="up_4i-oxu"/><path class="bm4iy94an"/><path class="nd6nhgvad"/><path class="j9tl64bsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:kn-1x1"} {...others} />);
}

export default Component;
