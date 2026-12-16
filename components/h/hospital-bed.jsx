import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/y/ylrur414c.css';
import '../../css/q/q9i2f1b7y.css';
import '../../css/y/yv4ybtnfb.css';
import '../../css/w/wrktueb2i.css';
import '../../css/f/fn1akybqy.css';
import '../../css/t/tr-oz4eqh.css';
import '../../css/i/i-y2ytxkj.css';
import '../../css/j/jqw3htbtc.css';
import '../../css/f/fn71q2ben.css';
import '../../css/o/o4tw48b3y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="wm-shadow ylrur414c"/><path class="q9i2f1b7y"/><path class="yv4ybtnfb"/><path class="wrktueb2i"/><path class="fn1akybqy"/><path class="tr-oz4eqh wm-shine"/><path class="i-y2ytxkj wm-s"/><path class="jqw3htbtc wm-s"/><path class="fn71q2ben wm-s"/><path class="o4tw48b3y wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:hospital-bed"} {...others} />);
}

export default Component;
