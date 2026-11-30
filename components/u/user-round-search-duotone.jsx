import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gpww_x41c.css';
import '../../css/j/jftc9fpkx.css';
import '../../css/n/n73pbuwgr.css';
import '../../css/l/lfg29bdov.css';
import '../../css/o/olhab5cvt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gpww_x41c"/><path class="jftc9fpkx"/><path class="n73pbuwgr"/><path class="jftc9fpkx"/><path class="lfg29bdov"/><path class="n73pbuwgr"/><path class="olhab5cvt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:user-round-search-duotone"} {...others} />);
}

export default Component;
