import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/k/kdj2u8h8m.css';
import '../../css/s/s8yg8ev2j.css';
import '../../css/r/rl038cc4x.css';
import '../../css/i/ibvf9bc3i.css';
import '../../css/w/wkmm0o7hi.css';
import '../../css/e/e6ll5msft.css';
import '../../css/w/wg9n82dak.css';
import '../../css/a/a_i-w9byy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="kdj2u8h8m"/><path class="s8yg8ev2j"/><path class="rl038cc4x wm-shine"/><path class="ibvf9bc3i wm-k"/><path class="wkmm0o7hi wm-a"/><path class="e6ll5msft"/><path class="wg9n82dak"/><path class="a_i-w9byy wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:edit"} {...others} />);
}

export default Component;
