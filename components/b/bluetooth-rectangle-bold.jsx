import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mj1mlbc0x.css';
import '../../css/g/gpzbf5b3c.css';
import '../../css/b/bkuskabkt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mj1mlbc0x"/><path class="gpzbf5b3c"/><path class="bkuskabkt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bluetooth-rectangle-bold"} {...others} />);
}

export default Component;
