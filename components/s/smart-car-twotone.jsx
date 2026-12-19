import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uho4pwb5p.css';
import '../../css/h/hsi4seb_v.css';
import '../../css/b/b_9kaxbld.css';
import '../../css/s/sy8zfw2sk.css';
import '../../css/b/bvszh0b6q.css';
import '../../css/s/sztqx_p0i.css';
import '../../css/h/h3ig89bno.css';
import '../../css/r/r2g-ni-dy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uho4pwb5p"/><path class="hsi4seb_v"/><path class="b_9kaxbld"/><path class="sy8zfw2sk"/><path class="bvszh0b6q"/><path class="sztqx_p0i"/><path class="h3ig89bno"/><path class="r2g-ni-dy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:smart-car-twotone"} {...others} />);
}

export default Component;
