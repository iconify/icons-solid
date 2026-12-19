import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/e/e19b9jwpa.css';
import '../../css/p/prnemljej.css';
import '../../css/c/cngi7-7zl.css';
import '../../css/m/m63cuibyb.css';
import '../../css/d/d9jf-2qkq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="e19b9jwpa"/><path class="prnemljej"/><path class="cngi7-7zl"/><path class="m63cuibyb"/><path class="d9jf-2qkq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:house-outline"} {...others} />);
}

export default Component;
