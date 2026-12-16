import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/x/xfjggqb5m.css';
import '../../css/j/jojhi7brw.css';
import '../../css/p/p0hgzqj6w.css';
import '../../css/a/as8w5bc_a.css';
import '../../css/m/mm115ac-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="xfjggqb5m"/><path class="jojhi7brw wm-k"/><path class="p0hgzqj6w wm-a"/><path class="as8w5bc_a wm-k"/><path class="mm115ac-t wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:bed-double-sketch"} {...others} />);
}

export default Component;
