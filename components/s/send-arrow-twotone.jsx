import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/g/goxzapdqz.css';
import '../../css/c/cr68u7bov.css';
import '../../css/t/td2iudb5j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="goxzapdqz"/><path class="cr68u7bov"/><path class="td2iudb5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-arrow-twotone"} {...others} />);
}

export default Component;
