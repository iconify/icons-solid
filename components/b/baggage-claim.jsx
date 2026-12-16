import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/conp5wo9j.css';
import '../../css/u/upyqjrbkh.css';
import '../../css/p/pwu_unspj.css';
import '../../css/y/yghuxxohq.css';
import '../../css/s/sefmve4kr.css';
import '../../css/z/zrtxw5b4j.css';
import '../../css/i/i-g9jybqo.css';
import '../../css/t/tcjinjbau.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="conp5wo9j"/><path class="upyqjrbkh"/><path class="pwu_unspj wm-shine"/><path class="wm-k yghuxxohq"/><path class="sefmve4kr wm-a"/><path class="zrtxw5b4j"/><path class="i-g9jybqo"/><path class="tcjinjbau wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:baggage-claim"} {...others} />);
}

export default Component;
