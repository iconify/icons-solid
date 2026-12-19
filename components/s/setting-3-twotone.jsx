import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/f/fj-6xh4wb.css';
import '../../css/q/qkkkaqb8b.css';
import '../../css/i/ib2zuccor.css';
import '../../css/p/ps98msdse.css';
import '../../css/k/kudgn7b9v.css';
import '../../css/s/snobnt5xe.css';
import '../../css/y/yocdgd5ta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="fj-6xh4wb"><path class="qkkkaqb8b"/><path class="ib2zuccor"/><path class="ps98msdse"/><path class="kudgn7b9v"/><path class="snobnt5xe"/><path class="yocdgd5ta"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:setting-3-twotone"} {...others} />);
}

export default Component;
