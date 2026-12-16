import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/x/x4ih0qmms.css';
import '../../css/d/dm7bcgdms.css';
import '../../css/w/w1dn5tbhw.css';
import '../../css/l/ltdnxdbjy.css';
import '../../css/s/sw2owycdq.css';
import '../../css/s/s0uyn-7lz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="x4ih0qmms"/><path class="dm7bcgdms wm-shine"/><path class="w1dn5tbhw wm-k"/><path class="ltdnxdbjy wm-a"/><path class="sw2owycdq wm-s"/><path class="s0uyn-7lz wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:package-check"} {...others} />);
}

export default Component;
