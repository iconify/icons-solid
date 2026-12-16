import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/b/bs3yktbdp.css';
import '../../css/q/q755iz5_z.css';
import '../../css/n/n86i6f_dt.css';
import '../../css/n/nbu25ob3m.css';
import '../../css/e/epggeubry.css';
import '../../css/k/k4rgx79fj.css';
import '../../css/x/xjvl2hb-m.css';
import '../../css/q/qjbpigppy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="bs3yktbdp"/><path class="q755iz5_z"/><path class="n86i6f_dt wm-shine"/><path class="nbu25ob3m wm-k"/><path class="epggeubry wm-a"/><path class="k4rgx79fj"/><path class="xjvl2hb-m"/><path class="qjbpigppy wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:cube"} {...others} />);
}

export default Component;
