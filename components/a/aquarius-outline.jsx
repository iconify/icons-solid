import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/jpvx90b6b.css';
import '../../css/s/ssnby0y4y.css';
import '../../css/u/u3cfndb1w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="jpvx90b6b"/><path class="ssnby0y4y"/><path class="u3cfndb1w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:aquarius-outline"} {...others} />);
}

export default Component;
