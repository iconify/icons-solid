import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/m/mwoinrbtb.css';
import '../../css/j/jhvn7ccej.css';
import '../../css/m/m534yupso.css';
import '../../css/w/w-zh41b9b.css';
import '../../css/d/dg_kucbqs.css';
import '../../css/n/nj4msxb_g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="mwoinrbtb"/><path class="jhvn7ccej"/><path class="m534yupso"/><path class="w-zh41b9b"/><path class="dg_kucbqs"/><path class="nj4msxb_g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:wand-sparkles"} {...others} />);
}

export default Component;
