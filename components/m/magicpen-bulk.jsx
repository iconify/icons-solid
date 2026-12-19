import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/di1u6hbde.css';
import '../../css/r/r647vcc5s.css';
import '../../css/s/skr7mhw0p.css';
import '../../css/r/rzk50nlaz.css';
import '../../css/l/lah-1bczj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="di1u6hbde"/><path class="r647vcc5s"/><path class="skr7mhw0p"/><path class="rzk50nlaz"/><path class="lah-1bczj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:magicpen-bulk"} {...others} />);
}

export default Component;
