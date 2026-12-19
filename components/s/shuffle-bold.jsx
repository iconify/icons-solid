import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a4tb45b3q.css';
import '../../css/b/b_kmuccjd.css';
import '../../css/q/qgaau30uz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="a4tb45b3q"/><path class="b_kmuccjd"/><path class="qgaau30uz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shuffle-bold"} {...others} />);
}

export default Component;
