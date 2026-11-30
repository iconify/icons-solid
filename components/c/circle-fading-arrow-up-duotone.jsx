import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/x7fg09brv.css';
import '../../css/f/ffyw0fbfw.css';
import '../../css/z/znu5tcctz.css';
import '../../css/r/rnmw-ebeu.css';
import '../../css/i/iyvwvfbmc.css';
import '../../css/i/iskxs8bnz.css';
import '../../css/u/udg9iduum.css';
import '../../css/c/czes8vbll.css';
import '../../css/g/ge2ibrbml.css';
import '../../css/d/dv6re0b-t.css';
import '../../css/i/ipigf65nl.css';
import '../../css/b/buti4kzbs.css';
import '../../css/l/lqrnvd9re.css';
import '../../css/b/br7wcdbyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="x7fg09brv"/><path class="ffyw0fbfw"/><path class="znu5tcctz"/><path class="rnmw-ebeu"/><path class="iyvwvfbmc"/><path class="iskxs8bnz"/><path class="udg9iduum"/><path class="czes8vbll"/><path class="ge2ibrbml"/><path class="dv6re0b-t"/><path class="ipigf65nl"/><path class="buti4kzbs"/><path class="lqrnvd9re"/><path class="br7wcdbyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-fading-arrow-up-duotone"} {...others} />);
}

export default Component;
