import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ctlqqabod.css';
import '../../css/k/k98qkxbyt.css';
import '../../css/h/hj6reab0o.css';
import '../../css/p/pt7_d6bnd.css';
import '../../css/h/h6aaxol1r.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/g/gql82hbgi.css';
import '../../css/o/oiwshuc6i.css';
import '../../css/k/ks0g4uxvb.css';
import '../../css/f/fntzryfta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ctlqqabod"/><path class="k98qkxbyt"/><path class="hj6reab0o"/><path class="pt7_d6bnd"/><path class="h6aaxol1r"/><path class="t_l-p1bke"/><path class="gql82hbgi"/><path class="oiwshuc6i"/><path class="ks0g4uxvb"/><path class="fntzryfta"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:list-restart-duotone"} {...others} />);
}

export default Component;
