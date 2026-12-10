import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v_bkfkb0t.css';
import '../../css/n/nv9qcacyl.css';
import '../../css/n/n5zpp8ban.css';
import '../../css/y/yw1l6mbyc.css';
import '../../css/y/yumvb1byg.css';

const viewBox = {"width":512,"height":512};
const content = `<defs><clipPath id="SVGnVGzkcSw"><path class="v_bkfkb0t"/></clipPath></defs><g clip-path="url(#SVGnVGzkcSw)" transform="translate(-119.5)scale(1.032)" class="nv9qcacyl"><path class="n5zpp8ban"/><path class="yw1l6mbyc"/><path class="yumvb1byg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cg-1x1"} {...others} />);
}

export default Component;
