import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uw101ob6h.css';
import '../../css/u/utz27db_n.css';
import '../../css/o/o_t35cmgh.css';
import '../../css/r/r32iubbxd.css';
import '../../css/i/ie-69xb3a.css';
import '../../css/r/r_otk8b5z.css';
import '../../css/r/ry9nf5bxs.css';
import '../../css/x/x5rlmsgyk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="uw101ob6h"/><rect class="utz27db_n"/><rect class="o_t35cmgh"/><circle class="r32iubbxd"/><circle class="ie-69xb3a"/><circle class="r_otk8b5z"/><circle class="ry9nf5bxs"/><path class="x5rlmsgyk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:qr-payment"} {...others} />);
}

export default Component;
