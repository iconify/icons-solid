import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jgdkg_bfb.css';
import '../../css/j/jwllr0bxj.css';
import '../../css/a/a9doyubze.css';
import '../../css/j/j5z8tlbfg.css';
import '../../css/h/hcgdgn-6k.css';
import '../../css/h/h2--dnbtv.css';
import '../../css/t/tc8g3lb_h.css';
import '../../css/c/cmrd0s3hk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jgdkg_bfb wm-shadow"/><path class="jwllr0bxj wm-k"/><path class="a9doyubze wm-k"/><path class="j5z8tlbfg wm-k"/><path class="hcgdgn-6k wm-k"/><path class="h2--dnbtv wm-k"/><path class="tc8g3lb_h wm-shine"/><path class="cmrd0s3hk wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:grid-3x3"} {...others} />);
}

export default Component;
