import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/p9ypwgl8j.css';
import '../../css/t/tfdt03hvu.css';
import '../../css/n/nbtnjvy8y.css';
import '../../css/t/tb2gjsz1v.css';
import '../../css/z/zw6ateyqv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="p9ypwgl8j"/><path class="tfdt03hvu wm-shine"/><path class="nbtnjvy8y wm-k"/><path class="tb2gjsz1v wm-a"/><path class="wm-deco zw6ateyqv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:calendar-x"} {...others} />);
}

export default Component;
