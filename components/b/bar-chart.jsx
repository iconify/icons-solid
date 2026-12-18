import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/g/g3d6scb3j.css';
import '../../css/e/exq_kdb5r.css';
import '../../css/k/ki2p9ebdy.css';
import '../../css/n/n0yqno39l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="g3d6scb3j"/><path class="exq_kdb5r"/><path class="ki2p9ebdy"/><path class="n0yqno39l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:bar-chart"} {...others} />);
}

export default Component;
