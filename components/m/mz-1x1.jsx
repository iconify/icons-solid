import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tkm_rw7jr.css';
import '../../css/m/m9pdjvm_a.css';
import '../../css/r/rxkizw7xr.css';
import '../../css/v/vjnycrbrm.css';
import '../../css/m/mo3t_onyz.css';
import '../../css/w/wf31d7yop.css';
import '../../css/t/t3_o6fb3u.css';
import '../../css/b/bwnh6_bqm.css';
import '../../css/c/c6df0hb3a.css';
import '../../css/x/xuh4q4bdv.css';
import '../../css/y/yn1_02i7f.css';
import '../../css/f/fjc-wsb3l.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="tkm_rw7jr"/><path class="m9pdjvm_a"/><path class="rxkizw7xr"/><path class="vjnycrbrm"/><path class="mo3t_onyz"/><path class="wf31d7yop"/><path class="t3_o6fb3u"/><path class="bwnh6_bqm"/><path class="c6df0hb3a"/><path class="xuh4q4bdv"/><path class="yn1_02i7f"/><path class="fjc-wsb3l"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:mz-1x1"} {...others} />);
}

export default Component;
