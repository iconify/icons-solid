import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/doj9fhgbh.css';
import '../../css/o/o78ou1biw.css';
import '../../css/n/nbtnjvy8y.css';
import '../../css/n/n515_gb4z.css';
import '../../css/z/zw6ateyqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="doj9fhgbh"/><path class="o78ou1biw wm-shine"/><path class="nbtnjvy8y wm-k"/><path class="n515_gb4z wm-a"/><path class="wm-deco zw6ateyqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:calendar-plus"} {...others} />);
}

export default Component;
