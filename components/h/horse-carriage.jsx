import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f9wvr8_rl.css';
import '../../css/z/zgr9jebxr.css';
import '../../css/h/hcfwadbfm.css';
import '../../css/n/nsz_hisoh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f9wvr8_rl"/><circle class="zgr9jebxr"/><path class="hcfwadbfm"/><line x1="7.75" x2="13.34" y1="12.5" y2="14.29"/><circle class="nsz_hisoh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:horse-carriage"} {...others} />);
}

export default Component;
