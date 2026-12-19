import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xy3cwdb4r.css';
import '../../css/x/xyy0oqb7p.css';
import '../../css/g/g56bh1bhs.css';
import '../../css/j/jf55bgb_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xy3cwdb4r"/><path class="xyy0oqb7p"/><path class="g56bh1bhs"/><path class="jf55bgb_a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-previous-outline"} {...others} />);
}

export default Component;
