import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/i/is4v_tb3o.css';
import '../../css/w/wgehvfbfn.css';
import '../../css/v/v0wj94bqg.css';
import '../../css/m/md-d6g0jo.css';
import '../../css/h/hjtf1bbud.css';
import '../../css/c/ccgmfybtd.css';
import '../../css/i/ioykszb5w.css';
import '../../css/t/tckry8bxz.css';
import '../../css/d/d9yeg2bvl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="is4v_tb3o"/><path class="wgehvfbfn"/><path class="v0wj94bqg"/><path class="md-d6g0jo"/></g><path class="hjtf1bbud"/><path class="ccgmfybtd"/><path class="ioykszb5w"/><path class="tckry8bxz"/><path class="d9yeg2bvl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-receive-duotone"} {...others} />);
}

export default Component;
