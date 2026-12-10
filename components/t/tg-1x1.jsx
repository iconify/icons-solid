import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/rep7jbbtt.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/u/u9bse6b0v.css';
import '../../css/y/y-qm_bczo.css';
import '../../css/e/eqmu1gcxy.css';
import '../../css/u/unnsumvag.css';
import '../../css/i/i91f9-byu.css';

const viewBox = {"width":512,"height":512};
const content = `<defs><clipPath id="SVGZLonidJi"><path class="rep7jbbtt"/></clipPath></defs><g clip-path="url(#SVGZLonidJi)" transform="translate(0 .3)scale(1.0316)" class="d2kvgvbvc"><path class="u9bse6b0v"/><path class="y-qm_bczo"/><path class="eqmu1gcxy"/><path class="unnsumvag"/><path class="i91f9-byu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:tg-1x1"} {...others} />);
}

export default Component;
