import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/djb5rp4nl.css';
import '../../css/s/s-o7llz6t.css';
import '../../css/x/x5ky0tbaq.css';
import '../../css/l/lxru8u9bb.css';
import '../../css/l/ls50n0b3j.css';
import '../../css/s/spnf7flxz.css';
import '../../css/g/gufd9cfwa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="djb5rp4nl"/><path class="s-o7llz6t"/><path class="x5ky0tbaq"/><path class="lxru8u9bb"/><path class="ls50n0b3j"/><path class="spnf7flxz"/><path class="gufd9cfwa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:driver-2-broken"} {...others} />);
}

export default Component;
