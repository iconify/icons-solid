import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/f7_iyeb0r.css';
import '../../css/u/u15fqibsp.css';
import '../../css/e/e6-ytlvvl.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="f7_iyeb0r"/><path class="u15fqibsp"/><path class="e6-ytlvvl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:rocket"} {...others} />);
}

export default Component;
