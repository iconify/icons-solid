import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uvmw2qbdc.css';
import '../../css/j/jevb5hbgc.css';
import '../../css/i/i_70rsb_y.css';
import '../../css/q/q9l0h3azb.css';
import '../../css/o/owedyv99b.css';
import '../../css/o/otnikvb4a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uvmw2qbdc"/><path class="jevb5hbgc"/><path class="i_70rsb_y"/><path class="q9l0h3azb"/><path class="owedyv99b"/><path class="otnikvb4a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:brick-wall-fire"} {...others} />);
}

export default Component;
