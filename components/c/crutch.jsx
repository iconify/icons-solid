import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lcc7hcbtj.css';
import '../../css/a/a9buk_fge.css';
import '../../css/u/uldj1revw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="lcc7hcbtj wm-k"/><path class="a9buk_fge wm-a"/><path class="uldj1revw wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:crutch"} {...others} />);
}

export default Component;
