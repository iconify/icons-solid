import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lf27g95lg.css';
import '../../css/k/k4t0nbphb.css';
import '../../css/t/tp7dcblew.css';
import '../../css/v/vfx-kbbzr.css';
import '../../css/o/o648647cb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lf27g95lg"/><path class="k4t0nbphb"/><path class="k4t0nbphb"/><path class="tp7dcblew"/><path class="vfx-kbbzr"/><path class="o648647cb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-pen-line-duotone"} {...others} />);
}

export default Component;
