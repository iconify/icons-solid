import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/r4j8z2ecf.css';
import '../../css/q/q66p2bb8q.css';
import '../../css/z/zigr49bko.css';
import '../../css/g/gjcp09bof.css';
import '../../css/t/tbq6u1bvp.css';
import '../../css/n/nqb54ro3m.css';
import '../../css/o/o6-5ohbcb.css';
import '../../css/u/u1ggxbcae.css';
import '../../css/y/y79qb-b_j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="r4j8z2ecf"/><path class="q66p2bb8q"/><path class="zigr49bko"/><path class="gjcp09bof wm-shine"/><path class="tbq6u1bvp wm-k"/><path class="nqb54ro3m wm-a"/><path class="o6-5ohbcb wm-s"/><path class="u1ggxbcae"/><path class="y79qb-b_j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:monitor-play"} {...others} />);
}

export default Component;
