import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rwznmabpi.css';
import '../../css/h/hp_f51bik.css';
import '../../css/p/p8a31xr4o.css';
import '../../css/r/rcu4irbnl.css';
import '../../css/u/u_hon7bwf.css';
import '../../css/o/oz62puhki.css';
import '../../css/r/r99ahx16b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="rwznmabpi"/><path class="hp_f51bik"/><path class="p8a31xr4o"/><path class="rcu4irbnl"/><path class="u_hon7bwf"/><path class="oz62puhki"/><path class="r99ahx16b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:server-plus-duotone"} {...others} />);
}

export default Component;
