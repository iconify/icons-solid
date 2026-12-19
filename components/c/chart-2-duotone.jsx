import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/r/rbvylfwxh.css';
import '../../css/d/d2udjnh1y.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/j/jfzddab_r.css';
import '../../css/d/d-z8tobek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="rbvylfwxh"/><path class="d2udjnh1y"/></g><path class="g7faa2bnd"/><path class="jfzddab_r"/><path class="d-z8tobek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:chart-2-duotone"} {...others} />);
}

export default Component;
