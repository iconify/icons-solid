import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jp30hwb-b.css';
import '../../css/d/d2kvgvbvc.css';
import '../../css/n/n20-tbbdu.css';
import '../../css/m/msg51hdas.css';
import '../../css/f/fhwlu1oxd.css';
import '../../css/p/ps5i15dcl.css';
import '../../css/u/uvzty6adp.css';

const viewBox = {"width":640,"height":480};
const content = `<defs><clipPath id="SVGq9Na1bSB"><path class="jp30hwb-b"/></clipPath></defs><g clip-path="url(#SVGq9Na1bSB)" transform="translate(75.1)scale(.9375)" class="d2kvgvbvc"><path class="n20-tbbdu"/><path class="msg51hdas"/><path class="fhwlu1oxd"/><path class="ps5i15dcl"/><path class="uvzty6adp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:kn-4x3"} {...others} />);
}

export default Component;
