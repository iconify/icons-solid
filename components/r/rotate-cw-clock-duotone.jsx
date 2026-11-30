import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/j/jfsq2-bim.css';
import '../../css/w/wrqeu-0io.css';
import '../../css/i/i690fccfq.css';
import '../../css/b/b_dv65b8k.css';
import '../../css/i/iqm4fdcqx.css';
import '../../css/h/hc4l-jbdt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="jfsq2-bim"/><path class="wrqeu-0io"/><path class="i690fccfq"/><path class="b_dv65b8k"/><path class="iqm4fdcqx"/><path class="hc4l-jbdt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:rotate-cw-clock-duotone"} {...others} />);
}

export default Component;
