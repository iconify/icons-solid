import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iq0d50b_h.css';
import '../../css/r/r2658qbus.css';
import '../../css/t/trnmc-pki.css';
import '../../css/h/hfv1ezbhn.css';
import '../../css/z/zzno3bb-a.css';
import '../../css/t/tmmo2nupi.css';
import '../../css/a/afsvbp57n.css';
import '../../css/g/g26hskb4a.css';
import '../../css/r/rdw5-nbcu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="iq0d50b_h"/><path class="r2658qbus"/><path class="trnmc-pki wm-shine"/><path class="hfv1ezbhn wm-k"/><path class="wm-a zzno3bb-a"/><path class="tmmo2nupi wm-s"/><path class="afsvbp57n"/><path class="g26hskb4a"/><path class="rdw5-nbcu wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:mail-x"} {...others} />);
}

export default Component;
