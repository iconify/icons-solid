import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l3xtuk_0z.css';
import '../../css/j/jaoxwzbot.css';
import '../../css/q/qxdvywbwu.css';
import '../../css/n/nsl3ijeil.css';
import '../../css/f/fdcbujuod.css';
import '../../css/u/uef8sbk3d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l3xtuk_0z"><path class="jaoxwzbot"/><path class="qxdvywbwu"/><path class="nsl3ijeil"/><path class="fdcbujuod"/><path class="uef8sbk3d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-coin-bnb-broken"} {...others} />);
}

export default Component;
