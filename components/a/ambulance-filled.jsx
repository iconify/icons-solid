import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/lp4ff4cfb.css';
import '../../css/a/a_6ir4b0j.css';
import '../../css/a/adi0robhc.css';
import '../../css/q/qldcecbuz.css';
import '../../css/p/pra-zlf_j.css';
import '../../css/o/odnwcubgc.css';
import '../../css/a/a_o8hy1wq.css';
import '../../css/i/ipjfvn8mz.css';
import '../../css/e/eioj8-4zb.css';
import '../../css/x/x3sflacnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGJadlFcXX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="lp4ff4cfb"/><path class="a_6ir4b0j"/></mask><g mask="url(#SVGJadlFcXX)"><path class="adi0robhc"/><path class="qldcecbuz"/><path class="pra-zlf_j"/><path class="odnwcubgc"/><path class="a_o8hy1wq"/></g><path class="ipjfvn8mz"/><path class="eioj8-4zb"/><path class="x3sflacnk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ambulance-filled"} {...others} />);
}

export default Component;
