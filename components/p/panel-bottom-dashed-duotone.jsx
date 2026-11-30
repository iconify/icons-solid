import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/irrffbcbq.css';
import '../../css/g/g_u5m0bmu.css';
import '../../css/r/r0w6aqbdh.css';
import '../../css/x/xvz8fno-z.css';
import '../../css/f/fwjy_j92z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="irrffbcbq"/><path class="irrffbcbq"/><path class="g_u5m0bmu"/><path class="r0w6aqbdh"/><path class="xvz8fno-z"/><path class="fwjy_j92z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:panel-bottom-dashed-duotone"} {...others} />);
}

export default Component;
