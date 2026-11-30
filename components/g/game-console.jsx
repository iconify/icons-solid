import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/n-7a_ebed.css';
import '../../css/d/djrnr_muo.css';
import '../../css/r/rm9qzmdcf.css';
import '../../css/t/tpvas01js.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="n-7a_ebed"/><path class="djrnr_muo"/><path class="rm9qzmdcf"/><path class="tpvas01js"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:game-console"} {...others} />);
}

export default Component;
