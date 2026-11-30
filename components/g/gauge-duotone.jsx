import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qsm-6nbcn.css';
import '../../css/q/qfv77qbiz.css';
import '../../css/x/xlq4e9ggw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="qsm-6nbcn"/><path class="qfv77qbiz"/><path class="xlq4e9ggw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:gauge-duotone"} {...others} />);
}

export default Component;
