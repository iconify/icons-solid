import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c0f_f5zcw.css';
import '../../css/d/d6pxtbdjy.css';
import '../../css/k/ktvp9qb_z.css';
import '../../css/e/e-y1m0oan.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="c0f_f5zcw"/><path class="d6pxtbdjy wm-a"/><path class="ktvp9qb_z wm-a"/><path class="e-y1m0oan"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pear-duo"} {...others} />);
}

export default Component;
