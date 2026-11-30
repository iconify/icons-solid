import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ezzhmbj5r.css';
import '../../css/p/p1xxj1bkd.css';
import '../../css/i/ihslwcbsg.css';
import '../../css/o/om8_4-jou.css';
import '../../css/z/zx7jiz6mi.css';
import '../../css/q/q4a9dxbva.css';
import '../../css/z/zs039j6uz.css';
import '../../css/v/vqe9eqb3q.css';
import '../../css/a/a8xfcmmvi.css';
import '../../css/n/nqprc0eyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ezzhmbj5r"/><path class="p1xxj1bkd"/><path class="ihslwcbsg"/><path class="om8_4-jou"/><path class="zx7jiz6mi"/><path class="q4a9dxbva"/><path class="zs039j6uz"/><path class="ezzhmbj5r"/><path class="vqe9eqb3q"/><path class="a8xfcmmvi"/><path class="nqprc0eyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:shield-cog-duotone"} {...others} />);
}

export default Component;
