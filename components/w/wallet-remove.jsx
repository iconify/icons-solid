import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l3tfl8wit.css';
import '../../css/y/y90dznhox.css';
import '../../css/n/nlfqqub6j.css';
import '../../css/v/v6gj7fbjk.css';
import '../../css/j/jzt1whpcm.css';
import '../../css/o/o4_5-ju6b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l3tfl8wit"/><path class="y90dznhox"/><path class="nlfqqub6j"/><path class="v6gj7fbjk"/><path class="jzt1whpcm"/><path class="o4_5-ju6b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-remove"} {...others} />);
}

export default Component;
