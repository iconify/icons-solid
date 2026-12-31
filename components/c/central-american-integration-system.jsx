import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/e/er099gbue.css';
import '../../css/n/nd7xdxbqd.css';
import '../../css/w/w4qrk-bqj.css';
import '../../css/n/ny1hb7bpm.css';
import '../../css/p/pincg9_7p.css';
import '../../css/l/lzmwe0btc.css';
import '../../css/g/gjpupwbcn.css';
import '../../css/n/nz7xksb9p.css';
import '../../css/g/gc1pr6lmu.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="er099gbue"/><circle class="nd7xdxbqd"/><circle class="w4qrk-bqj"/><circle class="ny1hb7bpm"/><circle class="pincg9_7p"/><circle class="lzmwe0btc"/><circle class="gjpupwbcn"/><path class="nz7xksb9p"/><path class="gc1pr6lmu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:central-american-integration-system"} {...others} />);
}

export default Component;
