import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a38ii-b7l.css';
import '../../css/t/tpc2v3bgd.css';
import '../../css/j/j0pz0qboe.css';
import '../../css/r/rbm41o1un.css';
import '../../css/k/krm3ub3pt.css';
import '../../css/f/flljfdvqi.css';
import '../../css/g/gqoz8ib9b.css';
import '../../css/c/cm6atmw-x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="a38ii-b7l"/><path class="tpc2v3bgd"/><path class="j0pz0qboe wm-shine"/><path class="rbm41o1un wm-k"/><path class="krm3ub3pt wm-a"/><path class="flljfdvqi"/><path class="gqoz8ib9b"/><path class="cm6atmw-x wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-chart"} {...others} />);
}

export default Component;
