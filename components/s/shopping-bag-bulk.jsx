import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pkl8h4b4r.css';
import '../../css/w/wtfbqjare.css';
import '../../css/m/mzyfti5kn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pkl8h4b4r"/><path class="wtfbqjare"/><path class="mzyfti5kn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shopping-bag-bulk"} {...others} />);
}

export default Component;
