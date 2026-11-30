import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q5f-yhb4f.css';
import '../../css/r/rfzwlyfwo.css';
import '../../css/d/df1whibgf.css';
import '../../css/x/xwngy2brz.css';
import '../../css/f/fr2jxwbxg.css';
import '../../css/x/xm1ks4bfj.css';
import '../../css/m/mxs4fv1zk.css';
import '../../css/v/vyp38jbms.css';
import '../../css/g/gfro6ufge.css';
import '../../css/i/izlsm6byr.css';
import '../../css/o/ov8dawbuj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="q5f-yhb4f"/><path class="rfzwlyfwo"/><path class="df1whibgf"/><path class="xwngy2brz"/><path class="fr2jxwbxg"/><path class="xm1ks4bfj"/><path class="mxs4fv1zk"/><path class="vyp38jbms"/><path class="gfro6ufge"/><path class="izlsm6byr"/><path class="ov8dawbuj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:dna"} {...others} />);
}

export default Component;
