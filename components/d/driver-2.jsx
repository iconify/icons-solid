import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/djb5rp4nl.css';
import '../../css/s/s-o7llz6t.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/l/lxru8u9bb.css';
import '../../css/l/ls50n0b3j.css';
import '../../css/s/spnf7flxz.css';
import '../../css/g/gufd9cfwa.css';
import '../../css/y/yirxaabex.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="djb5rp4nl"/><path class="s-o7llz6t"/><path class="qkllh3m2d"/><path class="lxru8u9bb"/><path class="ls50n0b3j"/><path class="spnf7flxz"/><path class="gufd9cfwa"/><path class="yirxaabex"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driver-2"} {...others} />);
}

export default Component;
