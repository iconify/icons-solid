import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/k/k8vvnvb_j.css';
import '../../css/z/ziz8vsd4p.css';
import '../../css/f/fj23pdbio.css';
import '../../css/m/mhpmdcbql.css';
import '../../css/o/oy6zrkpnl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dlkt7j5jj"/><path class="k8vvnvb_j"/><path class="ziz8vsd4p"/><path class="fj23pdbio"/><path class="mhpmdcbql"/><path class="oy6zrkpnl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lifebuoy"} {...others} />);
}

export default Component;
