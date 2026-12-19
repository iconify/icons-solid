import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/v6so0ybxe.css';
import '../../css/g/gbcaoshfv.css';
import '../../css/c/cqj0owceq.css';
import '../../css/r/r0kpple2v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="v6so0ybxe"/><path class="gbcaoshfv"/><path class="cqj0owceq"/><path class="r0kpple2v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:polyswarm-nct-outline"} {...others} />);
}

export default Component;
