import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/k4r3o-icq.css';
import '../../css/l/lv6kq7b9t.css';
import '../../css/l/lqdl1hbsc.css';
import '../../css/u/ulkydhs1k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="k4r3o-icq"/><path class="lv6kq7b9t"/><path class="lqdl1hbsc"/><path class="ulkydhs1k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:drill"} {...others} />);
}

export default Component;
