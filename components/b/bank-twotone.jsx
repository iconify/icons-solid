import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/f/f_5_jybvs.css';
import '../../css/h/ht4_op44b.css';
import '../../css/b/by1bvmyca.css';
import '../../css/r/r9kd0uazp.css';
import '../../css/n/nv9n7s02r.css';
import '../../css/r/r68213okx.css';
import '../../css/u/ufqs8ob4l.css';
import '../../css/s/skomw9bge.css';
import '../../css/g/gl2fsibnv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="f_5_jybvs"/><path class="ht4_op44b"/><path class="by1bvmyca"/><path class="r9kd0uazp"/><path class="nv9n7s02r"/><path class="r68213okx"/><path class="ufqs8ob4l"/><path class="skomw9bge"/><path class="gl2fsibnv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bank-twotone"} {...others} />);
}

export default Component;
