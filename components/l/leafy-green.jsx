import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/e/epimhhbuy.css';
import '../../css/q/qvzlggbhr.css';
import '../../css/e/ek17xjbgn.css';
import '../../css/n/nhrrpm01m.css';
import '../../css/u/u4xebhb6r.css';
import '../../css/y/y436j8tki.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="epimhhbuy wm-shadow"/><path class="qvzlggbhr"/><path class="ek17xjbgn"/><path class="nhrrpm01m"/><path class="u4xebhb6r wm-shine"/><path class="wm-deco y436j8tki"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:leafy-green"} {...others} />);
}

export default Component;
