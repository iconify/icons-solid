import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/a/azoaa0baj.css';
import '../../css/n/nvgeeibwv.css';
import '../../css/l/lls0wtf3s.css';
import '../../css/o/oy5ckrbra.css';
import '../../css/h/hdf3gcbyi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="azoaa0baj wm-deco"/><path class="nvgeeibwv wm-k"/><path class="lls0wtf3s wm-a"/><path class="oy5ckrbra wm-k"/><path class="hdf3gcbyi wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:surfboard-blueprint"} {...others} />);
}

export default Component;
