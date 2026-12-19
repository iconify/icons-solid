import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/p3810kbpt.css';
import '../../css/e/eym4pkbmr.css';
import '../../css/m/mkjgbxs-i.css';
import '../../css/n/n4gu30r3t.css';
import '../../css/y/yofyksaco.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="p3810kbpt"/><path class="eym4pkbmr"/><path class="mkjgbxs-i"/><path class="n4gu30r3t"/><path class="yofyksaco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:printer-outline"} {...others} />);
}

export default Component;
