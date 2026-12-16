import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/x85zbu3ss.css';
import '../../css/q/qmqsoigar.css';
import '../../css/k/kcwm5fbux.css';
import '../../css/p/pargge63k.css';
import '../../css/h/hzo842udz.css';
import '../../css/l/lil6u-_pa.css';
import '../../css/j/j_thkgbkg.css';
import '../../css/d/dw1rqab9r.css';
import '../../css/v/v3n8o_bbf.css';
import '../../css/c/cjpdoybgz.css';
import '../../css/e/emngzukwq.css';
import '../../css/e/ed_j_5rxi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wm-k x85zbu3ss"/><path class="qmqsoigar wm-k"/><path class="kcwm5fbux wm-a"/><path class="pargge63k wm-a"/><path class="hzo842udz wm-a"/><path class="lil6u-_pa"/><path class="j_thkgbkg"/><path class="dw1rqab9r wm-shine"/><path class="v3n8o_bbf wm-k"/><path class="cjpdoybgz wm-k"/><path class="emngzukwq wm-k"/><path class="ed_j_5rxi wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:pandal"} {...others} />);
}

export default Component;
