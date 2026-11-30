import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lyri1wb1d.css';
import '../../css/o/osu_4kbrx.css';
import '../../css/m/mx7t8ib1l.css';
import '../../css/b/bln1vjbvx.css';
import '../../css/k/ksga3duna.css';
import '../../css/c/ch313wscp.css';
import '../../css/j/jscqfoerz.css';
import '../../css/b/bja2ixbyl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lyri1wb1d"/><path class="osu_4kbrx"/><path class="mx7t8ib1l"/><path class="bln1vjbvx"/><path class="ksga3duna"/><path class="ch313wscp"/><path class="jscqfoerz"/><path class="bja2ixbyl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hand-metal-duotone"} {...others} />);
}

export default Component;
