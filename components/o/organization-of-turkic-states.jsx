import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/e/er099gbue.css';
import '../../css/p/p7_h1bcez.css';
import '../../css/l/l90ta0byx.css';
import '../../css/f/fnjjy2b9f.css';
import '../../css/i/ipzbx3i4m.css';
import '../../css/t/trwe-71al.css';
import '../../css/h/hmyhng2lw.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="er099gbue"/><path class="p7_h1bcez"/><path class="l90ta0byx"/><path class="fnjjy2b9f"/><circle class="ipzbx3i4m"/><circle class="trwe-71al"/><path class="hmyhng2lw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:organization-of-turkic-states"} {...others} />);
}

export default Component;
