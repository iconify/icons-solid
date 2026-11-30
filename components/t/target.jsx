import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/w/wc7tgdbzf.css';
import '../../css/h/h9qe0ib-l.css';
import '../../css/b/b_s0opbte.css';
import '../../css/k/kfdgg91bl.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGKvmWc63k" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="wc7tgdbzf"/></mask></defs><path class="h9qe0ib-l"/><g mask="url(#SVGKvmWc63k)"><path class="b_s0opbte"/></g><path class="kfdgg91bl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:target"} {...others} />);
}

export default Component;
