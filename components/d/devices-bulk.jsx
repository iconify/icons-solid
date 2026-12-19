import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/epqcz2bvp.css';
import '../../css/c/ci_tk0bhs.css';
import '../../css/b/bifln_bzp.css';
import '../../css/z/z7lou0t_h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="epqcz2bvp"/><path class="ci_tk0bhs"/><path class="bifln_bzp"/><path class="z7lou0t_h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:devices-bulk"} {...others} />);
}

export default Component;
