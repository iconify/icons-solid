import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juvycdcid.css';
import '../../css/v/v74jkyixf.css';
import '../../css/r/r-oavhjau.css';
import '../../css/i/iigptxxol.css';
import '../../css/x/xn12mfn1m.css';
import '../../css/v/vs2ur_omw.css';
import '../../css/f/fg-lwkbfr.css';
import '../../css/l/lz84zdv1h.css';
import '../../css/f/fzksd6bpu.css';
import '../../css/r/rljj59bqe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="juvycdcid wm-shadow"/><path class="v74jkyixf wm-shadow"/><path class="r-oavhjau"/><path class="iigptxxol"/><path class="xn12mfn1m"/><path class="vs2ur_omw"/><path class="fg-lwkbfr wm-shine"/><path class="lz84zdv1h wm-shine"/><path class="fzksd6bpu"/><path class="rljj59bqe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:contact-round"} {...others} />);
}

export default Component;
