import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/t_2lkqbxb.css';
import '../../css/v/v6kpu9ejw.css';
import '../../css/k/ktrplbbcv.css';
import '../../css/p/p17qw85ht.css';
import '../../css/i/iyanhgofy.css';
import '../../css/g/gwqpe3bqj.css';
import '../../css/r/rl3nsbcta.css';
import '../../css/y/y7hwlu5dg.css';
import '../../css/l/lqs6-3j2e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="t_2lkqbxb"><path class="v6kpu9ejw wm-shadow"/><path class="ktrplbbcv"/><path class="p17qw85ht"/><path class="iyanhgofy"/><path class="gwqpe3bqj"/><path class="rl3nsbcta wm-shine"/><path class="wm-deco y7hwlu5dg"/><path class="lqs6-3j2e wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-sticker:ferris-wheel"} {...others} />);
}

export default Component;
