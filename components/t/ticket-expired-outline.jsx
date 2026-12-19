import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pq5mr6xrb.css';
import '../../css/a/a88bm4bsi.css';
import '../../css/i/i1vtx3e1j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pq5mr6xrb"/><path class="a88bm4bsi"/><path class="i1vtx3e1j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-expired-outline"} {...others} />);
}

export default Component;
