import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/lhrv1zrsw.css';
import '../../css/p/podbuac7o.css';
import '../../css/d/d4lrvvb7c.css';
import '../../css/w/welrcacmu.css';
import '../../css/y/yz3kzbb8g.css';
import '../../css/z/zo2zucb6w.css';
import '../../css/p/pz2e0ehkg.css';
import '../../css/t/tpskzgixk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="lhrv1zrsw"/><path class="podbuac7o"/><path class="d4lrvvb7c"/><path class="welrcacmu wm-shine"/><path class="wm-k yz3kzbb8g"/><path class="wm-a zo2zucb6w"/><path class="pz2e0ehkg"/><path class="tpskzgixk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:caravan"} {...others} />);
}

export default Component;
