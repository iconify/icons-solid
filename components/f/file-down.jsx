import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kgr9m0bmi.css';
import '../../css/t/tpc2v3bgd.css';
import '../../css/j/j0pz0qboe.css';
import '../../css/r/rbm41o1un.css';
import '../../css/z/z62r98bws.css';
import '../../css/f/flljfdvqi.css';
import '../../css/q/qgbwhphqv.css';
import '../../css/c/cm6atmw-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kgr9m0bmi"/><path class="tpc2v3bgd"/><path class="j0pz0qboe wm-shine"/><path class="rbm41o1un wm-k"/><path class="wm-a z62r98bws"/><path class="flljfdvqi"/><path class="qgbwhphqv"/><path class="cm6atmw-x wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-down"} {...others} />);
}

export default Component;
