import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wcn2ijbhh.css';
import '../../css/q/qeq0uvbpw.css';
import '../../css/e/ewq5e8b0h.css';
import '../../css/k/kr9qfqbem.css';
import '../../css/a/a_bpc9b_h.css';
import '../../css/y/y6qmimb_l.css';
import '../../css/c/c7p657bsg.css';
import '../../css/u/uc81v16jo.css';
import '../../css/x/x82y5-6yg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="wcn2ijbhh"/><path class="qeq0uvbpw"/><path class="ewq5e8b0h"/><path class="kr9qfqbem"/><path class="a_bpc9b_h wm-shine"/><path class="wm-k y6qmimb_l"/><path class="c7p657bsg wm-a"/><path class="uc81v16jo"/><path class="x82y5-6yg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-woman-bob"} {...others} />);
}

export default Component;
