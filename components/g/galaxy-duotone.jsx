import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kw1fg8b_e.css';
import '../../css/c/c3ad1xb5v.css';
import '../../css/v/vt8uwrxfb.css';
import '../../css/p/pwzpulblj.css';
import '../../css/a/ab8_6v4rn.css';
import '../../css/m/mj5s13rae.css';
import '../../css/v/vi7bywbwq.css';
import '../../css/t/tnspednvf.css';
import '../../css/e/ex7g_1qkw.css';
import '../../css/c/cxjf4bc6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="kw1fg8b_e"/><path class="c3ad1xb5v"/><path class="vt8uwrxfb"/><path class="pwzpulblj"/><path class="ab8_6v4rn"/><path class="mj5s13rae"/><path class="vi7bywbwq"/><path class="tnspednvf"/><path class="ex7g_1qkw"/><path class="cxjf4bc6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:galaxy-duotone"} {...others} />);
}

export default Component;
