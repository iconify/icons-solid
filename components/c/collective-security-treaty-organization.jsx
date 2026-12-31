import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/g/g_iyx94qa.css';
import '../../css/q/qph27c_hk.css';
import '../../css/p/psh7z-brw.css';
import '../../css/e/ecg3hqbgc.css';
import '../../css/g/gewsk7w2o.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="g_iyx94qa"/><path class="qph27c_hk"/><path class="psh7z-brw"/><path class="ecg3hqbgc"/><circle class="gewsk7w2o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:collective-security-treaty-organization"} {...others} />);
}

export default Component;
