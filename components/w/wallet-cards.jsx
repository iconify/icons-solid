import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/s/sv9i97bwc.css';
import '../../css/f/fmvwh3bzi.css';
import '../../css/r/r9s9_osuz.css';
import '../../css/w/wi-1ipqvy.css';
import '../../css/u/ux1ux7b2z.css';
import '../../css/i/iobegnb2t.css';
import '../../css/v/v1reazkwc.css';
import '../../css/o/oqxanwbea.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="sv9i97bwc"/><path class="fmvwh3bzi"/><path class="r9s9_osuz wm-shine"/><path class="wi-1ipqvy wm-k"/><path class="ux1ux7b2z wm-a"/><path class="iobegnb2t"/><path class="v1reazkwc"/><path class="oqxanwbea wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:wallet-cards"} {...others} />);
}

export default Component;
