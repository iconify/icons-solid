import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wmjhlcbyv.css';
import '../../css/w/w3vd8k71c.css';
import '../../css/x/xda8zbbqm.css';
import '../../css/i/i4r3rw92q.css';
import '../../css/c/cau4bzv1u.css';
import '../../css/p/pz83-sbpc.css';
import '../../css/o/obzedzgmd.css';
import '../../css/p/pbp9-wbin.css';
import '../../css/s/sczexib3x.css';
import '../../css/e/edq_1jpys.css';
import '../../css/h/hjnjuwf4s.css';
import '../../css/c/cw_mqecpu.css';
import '../../css/m/mtp97_bbm.css';
import '../../css/t/tatgpubnk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path pathLength="100" class="wmjhlcbyv"/><path class="w3vd8k71c"/><path class="xda8zbbqm"/><path class="i4r3rw92q"/><path class="cau4bzv1u"/><path class="pz83-sbpc"/><path class="obzedzgmd"/><path class="pbp9-wbin"/><path class="sczexib3x"/><path class="edq_1jpys"/><path class="hjnjuwf4s"/><path class="cw_mqecpu"/><path class="mtp97_bbm"/><path class="tatgpubnk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chip-broken"} {...others} />);
}

export default Component;
