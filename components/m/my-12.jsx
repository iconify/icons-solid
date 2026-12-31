import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/m/mm_wv7bbg.css';
import '../../css/p/pxta_cj_z.css';
import '../../css/k/kulhskbey.css';
import '../../css/e/eoqphyb2h.css';
import '../../css/x/xgbftbunn.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="mm_wv7bbg"/><path class="pxta_cj_z"/><path class="kulhskbey"/><path class="eoqphyb2h"/><path class="xgbftbunn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:my-12"} {...others} />);
}

export default Component;
