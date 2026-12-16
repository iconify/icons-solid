import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/b/b0xd_dbiv.css';
import '../../css/z/z848_fbxp.css';
import '../../css/v/vze4wuf6n.css';
import '../../css/r/ri66iebxu.css';
import '../../css/k/kso_jeb-z.css';
import '../../css/x/x_kvaccep.css';
import '../../css/c/c8oc9tdvs.css';
import '../../css/t/tbpvg-76q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="b0xd_dbiv wm-deco"/><path class="wm-deco z848_fbxp"/><path class="vze4wuf6n wm-deco"/><path class="ri66iebxu wm-k"/><path class="kso_jeb-z wm-a"/><path class="wm-s x_kvaccep"/><path class="c8oc9tdvs wm-k"/><path class="tbpvg-76q wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:banknote-arrow-up-blueprint"} {...others} />);
}

export default Component;
