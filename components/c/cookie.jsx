import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rzap_cc5a.css';
import '../../css/c/ck2-_fsti.css';
import '../../css/a/asx3we98f.css';
import '../../css/f/f_l727bqa.css';
import '../../css/a/angtdybcc.css';
import '../../css/n/nk6tn3bmk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rzap_cc5a"/><circle class="ck2-_fsti"/><circle class="asx3we98f"/><circle class="f_l727bqa"/><circle class="angtdybcc"/><circle class="nk6tn3bmk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cookie"} {...others} />);
}

export default Component;
