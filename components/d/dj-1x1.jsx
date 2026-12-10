import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sou09i70h.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/jp0oulbtx.css';
import '../../css/r/rh2kj2bxl.css';
import '../../css/s/s38etfbjz.css';
import '../../css/z/zt18wcb5a.css';

const viewBox = {"width":512,"height":512};
const content = `<defs><clipPath id="SVGBEOgBb3L"><path class="sou09i70h"/></clipPath></defs><g clip-path="url(#SVGBEOgBb3L)" transform="translate(-40)scale(.722)" class="d2kvgvbvc"><path class="jp0oulbtx"/><path class="rh2kj2bxl"/><path class="s38etfbjz"/><path class="zt18wcb5a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:dj-1x1"} {...others} />);
}

export default Component;
