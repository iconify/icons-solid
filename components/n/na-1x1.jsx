import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jy6v7eb4r.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/e/erzf03bmv.css';
import '../../css/d/dn379dhaa.css';
import '../../css/z/z0w3znhyn.css';
import '../../css/d/d3pl2ebzx.css';
import '../../css/w/wvehh89kc.css';
import '../../css/z/z4376fblf.css';
import '../../css/w/wh3z3230y.css';

const viewBox = {"width":512,"height":512};
const content = `<defs><clipPath id="SVGIm7SndZc"><path class="jy6v7eb4r"/></clipPath></defs><g clip-path="url(#SVGIm7SndZc)" class="d2kvgvbvc"><path class="erzf03bmv"/><path class="dn379dhaa"/><path class="z0w3znhyn"/><path class="d3pl2ebzx"/><path class="wvehh89kc"/><path class="z4376fblf"/><path class="wh3z3230y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:na-1x1"} {...others} />);
}

export default Component;
