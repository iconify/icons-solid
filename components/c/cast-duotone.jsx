import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/w7ogvccrw.css';
import '../../css/a/afain9dzq.css';
import '../../css/u/u6edi3b-m.css';
import '../../css/q/qi22phmjq.css';
import '../../css/b/bqo53t6to.css';
import '../../css/k/kgtwcwb1e.css';
import '../../css/u/u8xv-lbay.css';
import '../../css/j/j-fxe5y4f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="w7ogvccrw"/><path class="afain9dzq"/><path class="u6edi3b-m"/><path class="qi22phmjq"/><path class="bqo53t6to"/><path class="kgtwcwb1e"/><path class="u8xv-lbay"/><path class="j-fxe5y4f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cast-duotone"} {...others} />);
}

export default Component;
