import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tnkd1mbmj.css';
import '../../css/b/bg2ejdbaq.css';
import '../../css/j/jdjdohvck.css';
import '../../css/t/tmowmdbgw.css';
import '../../css/y/yokj4xb4f.css';
import '../../css/q/qmm-_9ztn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="tnkd1mbmj"/><path class="bg2ejdbaq"/><path class="jdjdohvck"/><path class="tmowmdbgw"/><path class="tnkd1mbmj"/><path class="yokj4xb4f"/><path class="qmm-_9ztn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:book-open-text-duotone"} {...others} />);
}

export default Component;
