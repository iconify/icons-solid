import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/r/r4uaaccdm.css';
import '../../css/s/sko_j8b3b.css';
import '../../css/l/lux_v0u1j.css';
import '../../css/c/c3v5y95eo.css';
import '../../css/z/z37y-kbzc.css';
import '../../css/k/kk0v2jbwk.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="r4uaaccdm"/><path class="sko_j8b3b"/><path class="lux_v0u1j"/><path class="c3v5y95eo"/><circle class="z37y-kbzc"/><circle class="kk0v2jbwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:be-vlg"} {...others} />);
}

export default Component;
