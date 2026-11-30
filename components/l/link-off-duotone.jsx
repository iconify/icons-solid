import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/brcx_3bvs.css';
import '../../css/e/ervgxpduk.css';
import '../../css/j/jsjuz95kx.css';
import '../../css/e/ecexfqb6g.css';
import '../../css/z/z_fuppbxa.css';
import '../../css/q/q6eafnrst.css';
import '../../css/s/squvz7s8x.css';
import '../../css/h/h5aasnoaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="brcx_3bvs"/><path class="ervgxpduk"/><path class="jsjuz95kx"/><path class="ecexfqb6g"/><path class="z_fuppbxa"/><path class="q6eafnrst"/><path class="squvz7s8x"/><path class="h5aasnoaq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:link-off-duotone"} {...others} />);
}

export default Component;
