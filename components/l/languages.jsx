import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/msowy-b9b.css';
import '../../css/i/irf5r1mmm.css';
import '../../css/e/eosjsxb9o.css';
import '../../css/s/svq638zib.css';
import '../../css/p/pqhhqgbvd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="msowy-b9b"/><path class="irf5r1mmm"/><path class="eosjsxb9o"/><path class="svq638zib"/><path class="pqhhqgbvd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:languages"} {...others} />);
}

export default Component;
