import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a4t7s-cpr.css';
import '../../css/a/axn66gbrw.css';
import '../../css/t/tjohkkb-y.css';
import '../../css/t/tjrc_ub1r.css';
import '../../css/p/pyfp5oixy.css';
import '../../css/v/v3wixe-qb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="a4t7s-cpr"/><path class="axn66gbrw"/><path class="tjohkkb-y"/><path class="tjrc_ub1r"/><path class="pyfp5oixy"/><path class="v3wixe-qb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:recycle"} {...others} />);
}

export default Component;
