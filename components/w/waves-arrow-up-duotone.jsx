import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e6s9mk78y.css';
import '../../css/y/yaz21tltk.css';
import '../../css/h/hzi68llvv.css';
import '../../css/v/vxlv_cchq.css';
import '../../css/y/yvwbi-etd.css';
import '../../css/a/ayr--cbaw.css';
import '../../css/r/r7ze_tbyj.css';
import '../../css/m/mh25sccbi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e6s9mk78y"/><path class="yaz21tltk"/><path class="hzi68llvv"/><path class="vxlv_cchq"/><path class="yvwbi-etd"/><path class="ayr--cbaw"/><path class="r7ze_tbyj"/><path class="mh25sccbi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:waves-arrow-up-duotone"} {...others} />);
}

export default Component;
