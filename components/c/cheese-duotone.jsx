import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xmuszsdwz.css';
import '../../css/i/igxlpbbjn.css';
import '../../css/l/lqi6ipb5n.css';
import '../../css/e/eve8l7bol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="xmuszsdwz"/><path class="igxlpbbjn"/><path class="xmuszsdwz"/><path class="lqi6ipb5n"/><path class="eve8l7bol"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cheese-duotone"} {...others} />);
}

export default Component;
