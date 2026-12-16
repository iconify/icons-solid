import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bv-rr6zcs.css';
import '../../css/c/cs7745a8g.css';
import '../../css/h/h9tjf_lrw.css';
import '../../css/e/eqyo3ccco.css';
import '../../css/m/mn-wbeb5z.css';
import '../../css/i/i-letysam.css';
import '../../css/a/a7mer49io.css';
import '../../css/t/t3b7nubgs.css';
import '../../css/l/ls_jmvf9w.css';
import '../../css/r/rb66wxb9o.css';
import '../../css/u/u3zjfybkc.css';
import '../../css/f/f6oj2ubsb.css';
import '../../css/l/lbi53dlkb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="bv-rr6zcs wm-k"/><path class="cs7745a8g wm-k"/><path class="h9tjf_lrw wm-k"/><path class="eqyo3ccco wm-k"/><path class="mn-wbeb5z wm-k"/><path class="i-letysam wm-k"/><path class="a7mer49io wm-k"/><path class="t3b7nubgs wm-shine"/><path class="ls_jmvf9w wm-k"/><path class="rb66wxb9o wm-s"/><path class="u3zjfybkc wm-s"/><path class="f6oj2ubsb wm-s"/><path class="lbi53dlkb wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:user-cog"} {...others} />);
}

export default Component;
