import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/e/e_r24ibnw.css';
import '../../css/n/nr3ex5l9b.css';
import '../../css/o/ok8jm4zvz.css';
import '../../css/h/hmrl3ikzu.css';
import '../../css/p/pxmgdsbrx.css';
import '../../css/p/pml21hb7w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="e_r24ibnw"/><path class="nr3ex5l9b"/><path class="ok8jm4zvz"/><path class="hmrl3ikzu"/><path class="pxmgdsbrx"/><path class="pml21hb7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:users-round-collaboration-duotone"} {...others} />);
}

export default Component;
