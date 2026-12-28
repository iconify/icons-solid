import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/p7-_712wd.css';
import '../../css/s/sybrfbjlx.css';
import '../../css/b/bxr2h2bnz.css';
import '../../css/m/mm2k92jdj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="p7-_712wd"/><path class="sybrfbjlx"/><path class="bxr2h2bnz"/><path class="mm2k92jdj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:gift"} {...others} />);
}

export default Component;
