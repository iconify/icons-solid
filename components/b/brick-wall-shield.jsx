import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/mkb9rzb8i.css';
import '../../css/k/k6aaedqcg.css';
import '../../css/a/aiaoxcj2e.css';
import '../../css/q/q9l0h3azb.css';
import '../../css/o/owedyv99b.css';
import '../../css/p/p35c3m81b.css';
import '../../css/l/ld_nv8vvo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="mkb9rzb8i"/><path class="k6aaedqcg"/><path class="aiaoxcj2e"/><path class="q9l0h3azb"/><path class="owedyv99b"/><path class="p35c3m81b"/><path class="ld_nv8vvo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:brick-wall-shield"} {...others} />);
}

export default Component;
