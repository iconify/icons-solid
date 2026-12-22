import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/s/soct-uh2z.css';
import '../../css/c/cra7ocb6m.css';
import '../../css/c/ccx0wcbpv.css';
import '../../css/z/zdl-7lb6f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="soct-uh2z"/><path class="cra7ocb6m"/><path class="ccx0wcbpv"/><path class="zdl-7lb6f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:monitor-off"} {...others} />);
}

export default Component;
