import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/csy1yy6lh.css';
import '../../css/k/k9i0egbcq.css';
import '../../css/i/ir-aenbtf.css';
import '../../css/z/z-f0s8bgl.css';
import '../../css/z/z312lzb-c.css';
import '../../css/k/kdlqg094d.css';
import '../../css/l/la1vftj0y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="csy1yy6lh"/><path class="k9i0egbcq"/><path class="ir-aenbtf"/><path class="z-f0s8bgl"/><path class="z312lzb-c"/><path class="kdlqg094d"/><path class="la1vftj0y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:global-search-outline"} {...others} />);
}

export default Component;
