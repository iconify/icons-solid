import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wxingxb4a.css';
import '../../css/q/qwvhztbch.css';
import '../../css/i/iyyr9mqpk.css';
import '../../css/h/hf617yxtt.css';
import '../../css/h/h3zdr5bkz.css';
import '../../css/l/l1jsywbkz.css';
import '../../css/w/w86mmpmor.css';
import '../../css/z/zpd6r2dwh.css';
import '../../css/h/han-rnbcm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wxingxb4a"/><path class="qwvhztbch"/><path class="iyyr9mqpk"/><path class="hf617yxtt"/><path class="h3zdr5bkz"/><path class="l1jsywbkz"/><path class="w86mmpmor"/><path class="zpd6r2dwh"/><path class="han-rnbcm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:laser"} {...others} />);
}

export default Component;
