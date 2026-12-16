import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/h4a5y30ft.css';
import '../../css/p/po0351bpd.css';
import '../../css/a/ao_lon6qe.css';
import '../../css/j/j_zx3obtv.css';
import '../../css/u/unnoa1bdd.css';
import '../../css/v/vtss0acgy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="h4a5y30ft"/><path class="po0351bpd"/><path class="ao_lon6qe"/><path class="j_zx3obtv"/><path class="unnoa1bdd"/><path class="vtss0acgy wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:weight-duo"} {...others} />);
}

export default Component;
