import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/oeeo09b1v.css';
import '../../css/k/k6aaedqcg.css';
import '../../css/z/zvwj1nbbq.css';
import '../../css/q/q9l0h3azb.css';
import '../../css/o/owedyv99b.css';
import '../../css/d/d_x61acuo.css';
import '../../css/p/p35c3m81b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="oeeo09b1v"/><path class="k6aaedqcg"/><path class="zvwj1nbbq"/><path class="q9l0h3azb"/><path class="owedyv99b"/><path class="d_x61acuo"/><path class="p35c3m81b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:brick-wall"} {...others} />);
}

export default Component;
