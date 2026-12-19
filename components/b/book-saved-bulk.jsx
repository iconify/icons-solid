import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c_7vg249t.css';
import '../../css/d/ds1ie8b9h.css';
import '../../css/a/azytxvbrm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c_7vg249t"/><path class="ds1ie8b9h"/><path class="azytxvbrm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-saved-bulk"} {...others} />);
}

export default Component;
