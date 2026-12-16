import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/ry7k4ksox.css';
import '../../css/i/ijwp07jku.css';
import '../../css/t/tezkm7b7e.css';
import '../../css/v/vzumvabrg.css';
import '../../css/u/uk1d5optq.css';
import '../../css/q/qmfw-dv6z.css';
import '../../css/c/c86_uabvq.css';
import '../../css/s/spuw6qb-c.css';
import '../../css/o/onnj8mm8m.css';
import '../../css/w/wfhgybc3e.css';
import '../../css/l/lgy98lsgt.css';
import '../../css/b/brr7wiblt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ry7k4ksox wm-shadow"/><path class="ijwp07jku wm-k"/><path class="tezkm7b7e wm-k"/><path class="vzumvabrg wm-k"/><path class="uk1d5optq wm-k"/><path class="qmfw-dv6z wm-k"/><path class="c86_uabvq wm-shine"/><path class="spuw6qb-c wm-k"/><path class="onnj8mm8m wm-k"/><path class="wfhgybc3e wm-k"/><path class="lgy98lsgt wm-k"/><path class="brr7wiblt wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-pastel:ferris-wheel"} {...others} />);
}

export default Component;
