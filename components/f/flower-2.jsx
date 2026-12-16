import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nn82i395m.css';
import '../../css/a/a_i4veqgw.css';
import '../../css/r/ri37zfrvj.css';
import '../../css/p/p7wn8j44r.css';
import '../../css/q/q6d5spr6x.css';
import '../../css/b/b48u5sbna.css';
import '../../css/w/wfzqdhfoy.css';
import '../../css/n/nywu_2buw.css';
import '../../css/a/alvebjb4l.css';
import '../../css/j/jwmgr_b_f.css';
import '../../css/w/wdsmdqhnf.css';
import '../../css/h/hhhwi5b9r.css';
import '../../css/l/l3qmggbws.css';
import '../../css/n/n5gqy74ki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="nn82i395m wm-shadow"/><path class="a_i4veqgw wm-shadow"/><path class="ri37zfrvj wm-a"/><path class="p7wn8j44r wm-a"/><path class="q6d5spr6x wm-a"/><path class="b48u5sbna wm-a"/><path class="wfzqdhfoy wm-a"/><path class="nywu_2buw wm-k"/><path class="alvebjb4l wm-k"/><path class="jwmgr_b_f wm-k"/><path class="wdsmdqhnf wm-k"/><path class="hhhwi5b9r wm-k"/><path class="l3qmggbws wm-shine"/><path class="n5gqy74ki wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:flower-2"} {...others} />);
}

export default Component;
