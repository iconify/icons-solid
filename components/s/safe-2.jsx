import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sul8xtbfm.css';
import '../../css/n/n--3cp7cr.css';
import '../../css/j/j-r8iwbkh.css';
import '../../css/o/o7rchn3_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sul8xtbfm"/><path class="n--3cp7cr"/><path class="j-r8iwbkh"/><path class="o7rchn3_a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:safe-2"} {...others} />);
}

export default Component;
