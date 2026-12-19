import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/l/lve9hubbw.css';
import '../../css/a/aoz5lcbiw.css';
import '../../css/p/p5yhjj79m.css';
import '../../css/p/p0egymq1h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="lve9hubbw"/><path class="aoz5lcbiw"/><path class="p5yhjj79m"/><path class="p0egymq1h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:textalign-justifyright-bulk"} {...others} />);
}

export default Component;
