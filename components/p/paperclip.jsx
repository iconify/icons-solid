import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rnx9apbin.css';
import '../../css/s/s7mvnz11g.css';
import '../../css/k/kmuumqbbk.css';
import '../../css/q/qro1o0boq.css';
import '../../css/i/if2igdf_b.css';
import '../../css/a/avm_o7bkg.css';
import '../../css/q/qauy9rbpo.css';
import '../../css/t/t_t211cpm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rnx9apbin wm-shadow"/><path class="s7mvnz11g wm-shadow"/><path class="kmuumqbbk wm-shadow"/><path class="qro1o0boq wm-k"/><path class="if2igdf_b wm-k"/><path class="avm_o7bkg wm-k"/><path class="qauy9rbpo wm-k"/><path class="t_t211cpm wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-soft3d:paperclip"} {...others} />);
}

export default Component;
