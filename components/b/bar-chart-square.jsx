import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/q/qriclg0cx.css';
import '../../css/d/dc9n_o3sn.css';
import '../../css/n/n-rx7cceo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="sul8xtbfm"/><path class="qriclg0cx"/><path class="dc9n_o3sn"/><path class="n-rx7cceo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bar-chart-square"} {...others} />);
}

export default Component;
