import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/ki9ie9kwx.css';
import '../../css/q/q_edk90ms.css';
import '../../css/j/jqzmtrbiw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ki9ie9kwx"/><path class="q_edk90ms"/><path class="jqzmtrbiw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tv-filled"} {...others} />);
}

export default Component;
