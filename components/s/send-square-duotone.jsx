import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/lxk54beek.css';
import '../../css/z/zr7_3cbhf.css';
import '../../css/a/apbmuxbju.css';
import '../../css/r/rjvs7abbm.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/n/nph7opdqr.css';
import '../../css/j/jwxnw2fag.css';
import '../../css/k/kzuaz1x-m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="lxk54beek"/><path clip-rule="evenodd" class="zr7_3cbhf"/><path clip-rule="evenodd" class="apbmuxbju"/><path clip-rule="evenodd" class="rjvs7abbm"/></g><path class="g7faa2bnd"/><path class="nph7opdqr"/><path class="jwxnw2fag"/><path class="kzuaz1x-m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-square-duotone"} {...others} />);
}

export default Component;
