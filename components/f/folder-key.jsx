import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wwk95ebax.css';
import '../../css/p/paj4gablo.css';
import '../../css/i/i42uuvbgr.css';
import '../../css/p/pec24qbaw.css';
import '../../css/p/pcx-gnnrt.css';
import '../../css/x/x61t21bin.css';
import '../../css/t/t2q-wu2sy.css';
import '../../css/o/og7dj8bhd.css';
import '../../css/g/gf91ddsoi.css';
import '../../css/m/mxqibwb0l.css';
import '../../css/l/lo33il3pc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="wm-shadow wwk95ebax"/><path class="paj4gablo wm-k"/><path class="i42uuvbgr wm-k"/><path class="pec24qbaw wm-k"/><path class="pcx-gnnrt wm-k"/><path class="wm-k x61t21bin"/><path class="t2q-wu2sy wm-shine"/><path class="og7dj8bhd wm-k"/><path class="gf91ddsoi wm-k"/><path class="mxqibwb0l wm-k"/><path class="lo33il3pc wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:folder-key"} {...others} />);
}

export default Component;
