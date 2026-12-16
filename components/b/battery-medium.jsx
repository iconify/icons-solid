import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kvw5rvb4d.css';
import '../../css/x/xu74-qg8p.css';
import '../../css/l/lca-hnymg.css';
import '../../css/h/hj1ta-bve.css';
import '../../css/q/qabuqqbou.css';
import '../../css/j/j2a3cebgz.css';
import '../../css/u/urwma_b2g.css';
import '../../css/v/vgb6ysbnw.css';
import '../../css/b/b2uh8v9gt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kvw5rvb4d"/><path class="xu74-qg8p"/><path class="lca-hnymg"/><path class="hj1ta-bve wm-shine"/><path class="qabuqqbou wm-k"/><path class="j2a3cebgz wm-a"/><path class="urwma_b2g"/><path class="vgb6ysbnw"/><path class="b2uh8v9gt wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:battery-medium"} {...others} />);
}

export default Component;
