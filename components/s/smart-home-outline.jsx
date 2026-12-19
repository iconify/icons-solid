import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/x2hiisb7u.css';
import '../../css/k/k-og_s24c.css';
import '../../css/r/rby1nlbkq.css';
import '../../css/a/acp_lobpd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="x2hiisb7u"/><path class="k-og_s24c"/><path class="rby1nlbkq"/><path class="acp_lobpd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smart-home-outline"} {...others} />);
}

export default Component;
