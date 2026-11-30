import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/s541yzbyt.css';
import '../../css/c/cetl_bc9d.css';
import '../../css/m/mt2-dab-r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="s541yzbyt"/><path class="cetl_bc9d"/><path class="mt2-dab-r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:monitor-check"} {...others} />);
}

export default Component;
