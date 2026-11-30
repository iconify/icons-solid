import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oge_lhbou.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/l/l0v-b4kbr.css';
import '../../css/e/exzox6mth.css';
import '../../css/q/qtxvlht3c.css';
import '../../css/p/pk5zo_b2x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="oge_lhbou"/><path class="oge_lhbou"/><path class="boz1ay-3b"/><path class="l0v-b4kbr"/><path class="exzox6mth"/><path class="qtxvlht3c"/><path class="pk5zo_b2x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-sliders-duotone"} {...others} />);
}

export default Component;
