import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/ama8mzbrv.css';
import '../../css/g/gyt-bb83d.css';
import '../../css/e/ed8oi9b1h.css';
import '../../css/t/tzesgxbdi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ama8mzbrv"/><path class="gyt-bb83d"/><path class="ed8oi9b1h"/><path class="tzesgxbdi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emoji-happy-broken"} {...others} />);
}

export default Component;
