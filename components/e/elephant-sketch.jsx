import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/t/t1-_3kb4k.css';
import '../../css/e/edjfgmb1w.css';
import '../../css/c/cimwpeghl.css';
import '../../css/u/uf6we-h-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="t1-_3kb4k wm-k"/><path class="edjfgmb1w wm-a"/><path class="cimwpeghl wm-k"/><path class="uf6we-h-y wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:elephant-sketch"} {...others} />);
}

export default Component;
