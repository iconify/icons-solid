import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zbllo_b-z.css';
import '../../css/x/x1we3vsba.css';
import '../../css/z/zftoljryh.css';
import '../../css/f/fhjeu0b0c.css';
import '../../css/i/iso1nfb6o.css';
import '../../css/u/udhz1y0sg.css';
import '../../css/i/ibjedabyy.css';
import '../../css/t/t0usl3bdb.css';
import '../../css/d/dlw4cub2s.css';
import '../../css/j/jt_gpacgn.css';
import '../../css/q/qg4rxbb7n.css';
import '../../css/c/cic75lbtb.css';
import '../../css/j/jblkjeezf.css';
import '../../css/c/cxz3utbgj.css';
import '../../css/o/o38s7idzf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k zbllo_b-z"/><path class="wm-k x1we3vsba"/><path class="wm-k zftoljryh"/><path class="fhjeu0b0c wm-shine"/><path class="iso1nfb6o wm-k"/><path class="udhz1y0sg wm-k"/><path class="ibjedabyy wm-k"/><path class="t0usl3bdb wm-shine"/><path class="dlw4cub2s wm-s"/><path class="jt_gpacgn wm-s"/><path class="qg4rxbb7n wm-s"/><path class="cic75lbtb wm-shine"/><path class="jblkjeezf wm-s"/><path class="cxz3utbgj wm-s"/><path class="o38s7idzf wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:user-key"} {...others} />);
}

export default Component;
