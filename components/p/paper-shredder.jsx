import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/n/nz31xw14x.css';
import '../../css/l/lfd8ncu-k.css';
import '../../css/t/tnu1xmbif.css';
import '../../css/v/vqyqs1q5j.css';
import '../../css/d/dxcxd-_dq.css';
import '../../css/d/dkoh5t7cr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="nz31xw14x"/><path class="lfd8ncu-k"/><path class="tnu1xmbif"/><path class="vqyqs1q5j"/><path class="dxcxd-_dq"/><path class="dkoh5t7cr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:paper-shredder"} {...others} />);
}

export default Component;
