import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/kagz1gbij.css';
import '../../css/u/ufe46qbqh.css';
import '../../css/z/zv70u2jyh.css';
import '../../css/y/y87qd_bfi.css';
import '../../css/f/f1t0iuhks.css';
import '../../css/f/fmhjz3pyv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="kagz1gbij"/><path class="ufe46qbqh"/><path class="zv70u2jyh"/><path class="y87qd_bfi"/><path class="f1t0iuhks"/><path class="fmhjz3pyv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:brush-cleaning"} {...others} />);
}

export default Component;
