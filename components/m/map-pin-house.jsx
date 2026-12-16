import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/e/eh2rwjp0r.css';
import '../../css/g/geu7boy3z.css';
import '../../css/t/t7xhymb1q.css';
import '../../css/z/z7nggsblh.css';
import '../../css/v/v2ukonb-w.css';
import '../../css/c/cptlkc8sh.css';
import '../../css/l/l3sf2dbiz.css';
import '../../css/q/q_uqx57pl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="eh2rwjp0r"/><path class="geu7boy3z"/><path class="t7xhymb1q"/><path class="wm-shine z7nggsblh"/><path class="v2ukonb-w wm-k"/><path class="cptlkc8sh wm-a"/><path class="l3sf2dbiz"/><path class="q_uqx57pl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:map-pin-house"} {...others} />);
}

export default Component;
