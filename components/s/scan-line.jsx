import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qkcqn3uvm.css';
import '../../css/d/dywp0cc2a.css';
import '../../css/m/mfhnikfor.css';
import '../../css/m/mouqaibui.css';
import '../../css/r/rcsa-_-hp.css';
import '../../css/s/sfv1c274c.css';
import '../../css/c/cjc2lk1rq.css';
import '../../css/v/vggl5jb0w.css';
import '../../css/h/hls292b-f.css';
import '../../css/c/c4g-o9t3d.css';
import '../../css/q/qj7abefbm.css';
import '../../css/e/ebgbbe9me.css';
import '../../css/u/u311zqkhf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="qkcqn3uvm wm-shadow"/><path class="dywp0cc2a wm-a"/><path class="mfhnikfor wm-a"/><path class="mouqaibui wm-a"/><path class="rcsa-_-hp wm-a"/><path class="sfv1c274c wm-a"/><path class="cjc2lk1rq wm-shine"/><path class="vggl5jb0w wm-k"/><path class="hls292b-f wm-k"/><path class="c4g-o9t3d wm-k"/><path class="qj7abefbm wm-k"/><path class="ebgbbe9me wm-k"/><path class="u311zqkhf wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-gothic:scan-line"} {...others} />);
}

export default Component;
