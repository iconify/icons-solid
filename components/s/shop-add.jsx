import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f1aqf1gwl.css';
import '../../css/h/hj8n042-z.css';
import '../../css/u/u2172kxkx.css';
import '../../css/b/bq790ga9b.css';
import '../../css/s/s1sa7t1bn.css';
import '../../css/p/p1vfobw8h.css';
import '../../css/t/t330cabtp.css';
import '../../css/y/yqh890bbn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f1aqf1gwl"/><path class="hj8n042-z"/><path class="u2172kxkx"/><path class="bq790ga9b"/><path class="s1sa7t1bn"/><path class="p1vfobw8h"/><path class="t330cabtp"/><path class="yqh890bbn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shop-add"} {...others} />);
}

export default Component;
