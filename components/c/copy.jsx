import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/exwrc0-ch.css';
import '../../css/b/bvqm92bfp.css';
import '../../css/p/pzspg1kmi.css';
import '../../css/u/u8tb45b2h.css';
import '../../css/s/s5_qksbwk.css';
import '../../css/f/f0xsq2bfm.css';
import '../../css/o/o_uhdqvrr.css';
import '../../css/q/q04uppbdg.css';
import '../../css/o/oiomvmncy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="exwrc0-ch"><path class="bvqm92bfp wm-a"/><path class="pzspg1kmi wm-a"/><path class="u8tb45b2h wm-shadow"/><path class="s5_qksbwk wm-shadow"/><path class="f0xsq2bfm wm-a"/><path class="o_uhdqvrr wm-a"/><path class="q04uppbdg wm-shadow"/><path class="oiomvmncy wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:copy"} {...others} />);
}

export default Component;
