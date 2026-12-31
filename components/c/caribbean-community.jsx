import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/g/g_iyx94qa.css';
import '../../css/i/ikatgjnuw.css';
import '../../css/q/q-0mcgtkr.css';
import '../../css/a/aks5-raya.css';
import '../../css/f/fgwju9b0x.css';
import '../../css/m/mr3x9dbdu.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="g_iyx94qa"/><path class="ikatgjnuw"/><circle class="q-0mcgtkr"/><circle class="aks5-raya"/><path class="fgwju9b0x"/><path class="mr3x9dbdu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:caribbean-community"} {...others} />);
}

export default Component;
