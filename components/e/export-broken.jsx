import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/c/cuppt4bmo.css';
import '../../css/o/ojur59wzu.css';
import '../../css/d/dzvx3lbnr.css';
import '../../css/v/v0ypcofkr.css';
import '../../css/b/b7ez7xb3k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="cuppt4bmo"/><path class="ojur59wzu"/><path class="dzvx3lbnr"/><path class="v0ypcofkr"/><path class="b7ez7xb3k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-broken"} {...others} />);
}

export default Component;
