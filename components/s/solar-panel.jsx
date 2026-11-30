import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/r-paaab1k.css';
import '../../css/i/is6_vcctw.css';
import '../../css/g/gd6py_b_p.css';
import '../../css/x/xu-2md27x.css';
import '../../css/c/cetl_bc9d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="r-paaab1k"/><path class="is6_vcctw"/><path class="gd6py_b_p"/><path class="xu-2md27x"/><path class="cetl_bc9d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:solar-panel"} {...others} />);
}

export default Component;
