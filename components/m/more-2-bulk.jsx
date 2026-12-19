import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/o/o1to14b6g.css';
import '../../css/i/ia0q3cilj.css';
import '../../css/k/kbn-9ac8u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="o1to14b6g"/><path class="ia0q3cilj"/><path class="kbn-9ac8u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:more-2-bulk"} {...others} />);
}

export default Component;
