import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/n/nhtk03brt.css';
import '../../css/d/dtokaqfhl.css';
import '../../css/d/det241qwk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path pathLength="100" class="nhtk03brt"/><path class="dtokaqfhl"/><path class="det241qwk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:target-broken"} {...others} />);
}

export default Component;
