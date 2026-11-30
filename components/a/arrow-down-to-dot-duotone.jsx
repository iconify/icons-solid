import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mj5_6ebaz.css';
import '../../css/x/xmvtm1bya.css';
import '../../css/p/p84prgbtw.css';
import '../../css/r/rbf51t9dj.css';
import '../../css/a/ai7q5m0yy.css';
import '../../css/d/deerzsbja.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mj5_6ebaz"/><path class="xmvtm1bya"/><path class="p84prgbtw"/><path class="rbf51t9dj"/><path class="ai7q5m0yy"/><path class="deerzsbja"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:arrow-down-to-dot-duotone"} {...others} />);
}

export default Component;
