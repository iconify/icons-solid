import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/g/gba88fq1k.css';
import '../../css/d/d8x8clzjw.css';
import '../../css/u/uafk9ub2p.css';
import '../../css/y/y6pr3acng.css';
import '../../css/b/bwvgxzb-h.css';
import '../../css/j/jerz-acij.css';
import '../../css/b/bm5m8qq1q.css';
import '../../css/k/ktvjllbas.css';
import '../../css/b/btn04ya7g.css';
import '../../css/q/q8kagcclt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="gba88fq1k wm-shadow"/><path class="d8x8clzjw wm-shadow"/><path class="uafk9ub2p"/><path class="y6pr3acng"/><path class="bwvgxzb-h"/><path class="jerz-acij"/><path class="bm5m8qq1q wm-shine"/><path class="ktvjllbas wm-shine"/><path class="btn04ya7g"/><path class="q8kagcclt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:message-square-more"} {...others} />);
}

export default Component;
