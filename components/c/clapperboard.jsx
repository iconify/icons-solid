import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kic6nwodg.css';
import '../../css/c/cvimgbbzz.css';
import '../../css/p/pfvslvqgt.css';
import '../../css/a/alwr0q__s.css';
import '../../css/g/g3xlzf-4k.css';
import '../../css/u/u29_bwbji.css';
import '../../css/r/rkm_7kbri.css';
import '../../css/h/hlyvh2u7z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kic6nwodg"/><path class="cvimgbbzz"/><path class="pfvslvqgt wm-shine"/><path class="alwr0q__s wm-k"/><path class="g3xlzf-4k wm-a"/><path class="u29_bwbji"/><path class="rkm_7kbri"/><path class="hlyvh2u7z wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:clapperboard"} {...others} />);
}

export default Component;
