import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/g/g1w-rib1t.css';
import '../../css/k/ktibj0bph.css';
import '../../css/u/u3-qyeikl.css';
import '../../css/m/mqmxmdbgy.css';
import '../../css/k/kajh3nb8h.css';
import '../../css/u/uocu4sb0t.css';
import '../../css/t/tzt881beo.css';
import '../../css/i/i_ntc6b-t.css';
import '../../css/s/stoy9mbsh.css';
import '../../css/j/jqjrerbzr.css';
import '../../css/b/byfz97bgu.css';
import '../../css/q/qj3-p6xei.css';
import '../../css/i/i815y2bbf.css';
import '../../css/e/e4j3jeb8o.css';
import '../../css/p/p_qdximag.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="g1w-rib1t wm-shadow"/><path class="ktibj0bph wm-shadow"/><path class="u3-qyeikl wm-shadow"/><path class="mqmxmdbgy wm-shadow"/><path class="kajh3nb8h wm-shadow"/><path class="uocu4sb0t wm-shadow"/><path class="tzt881beo wm-shadow"/><path class="i_ntc6b-t wm-shadow"/><path class="stoy9mbsh wm-shadow"/><path class="jqjrerbzr wm-shadow"/><path class="byfz97bgu wm-shadow"/><path class="qj3-p6xei wm-k"/><path class="i815y2bbf wm-k"/><path class="e4j3jeb8o wm-k"/><path class="p_qdximag wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:hand-grab"} {...others} />);
}

export default Component;
