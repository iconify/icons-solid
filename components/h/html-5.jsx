import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/k/k2h2gzjnd.css';
import '../../css/n/nyk2c3bum.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="k2h2gzjnd"/><path class="nyk2c3bum"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:html-5"} {...others} />);
}

export default Component;
