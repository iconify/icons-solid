import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b_-dr6bun.css';
import '../../css/h/hfdshdc-w.css';
import '../../css/s/sm1vf5bij.css';
import '../../css/c/ct885_sei.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b_-dr6bun"/><path class="hfdshdc-w"/><path class="sm1vf5bij"/><path class="ct885_sei"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:sort-horizontal"} {...others} />);
}

export default Component;
