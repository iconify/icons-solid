import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/m/mqph4jb9w.css';
import '../../css/u/u810jabeh.css';
import '../../css/b/b80g62tci.css';
import '../../css/k/kbjtmkbps.css';
import '../../css/o/o9_j-v31z.css';
import '../../css/o/otij-vett.css';
import '../../css/o/oq-5u-bhj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="mqph4jb9w"/><path class="u810jabeh wm-a"/><path class="b80g62tci wm-a"/><path class="kbjtmkbps wm-a"/><path class="o9_j-v31z wm-shine"/><path class="otij-vett wm-a"/><path class="oq-5u-bhj wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:kanban"} {...others} />);
}

export default Component;
