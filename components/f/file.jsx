import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/g/g9mt46brz.css';
import '../../css/q/qd1m3lmpc.css';
import '../../css/j/j0pz0qboe.css';
import '../../css/r/rbm41o1un.css';
import '../../css/f/fkbxfnbau.css';
import '../../css/d/dvcohwdsk.css';
import '../../css/e/eb3is_b3o.css';
import '../../css/m/mnrk1p4yr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="g9mt46brz"/><path class="qd1m3lmpc"/><path class="j0pz0qboe wm-shine"/><path class="rbm41o1un wm-k"/><path class="fkbxfnbau wm-a"/><path class="dvcohwdsk"/><path class="eb3is_b3o"/><path class="mnrk1p4yr wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file"} {...others} />);
}

export default Component;
