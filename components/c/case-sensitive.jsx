import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/q/qe0phfb8z.css';
import '../../css/o/o-icicc7l.css';
import '../../css/v/v9nc87bmk.css';
import '../../css/p/ph6c1xz2i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="qe0phfb8z"/><path class="o-icicc7l"/><path class="v9nc87bmk"/><path class="ph6c1xz2i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:case-sensitive"} {...others} />);
}

export default Component;
