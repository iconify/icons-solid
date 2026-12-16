import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d4imncc_o.css';
import '../../css/o/ow3zpub4i.css';
import '../../css/s/s21-rfbhd.css';
import '../../css/l/lqhd0-bwn.css';
import '../../css/k/ktu7nlbyt.css';
import '../../css/n/ndet0hbwv.css';
import '../../css/f/fxzo_dbbg.css';
import '../../css/e/et_5vibmi.css';
import '../../css/t/tk5jfgbsp.css';
import '../../css/g/g7j-6ezvd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d4imncc_o wm-shadow"/><path class="ow3zpub4i wm-k"/><path class="s21-rfbhd wm-k"/><path class="lqhd0-bwn wm-k"/><path class="ktu7nlbyt wm-k"/><path class="ndet0hbwv wm-k"/><path class="fxzo_dbbg wm-k"/><path class="et_5vibmi wm-shine"/><path class="tk5jfgbsp wm-k"/><path class="g7j-6ezvd wm-s"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:shower-head"} {...others} />);
}

export default Component;
