import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/anjz4wblu.css';
import '../../css/c/ckjngkb9y.css';
import '../../css/h/h1s_gcp7j.css';
import '../../css/p/pdfwv1kwf.css';
import '../../css/j/jcdf00wpk.css';
import '../../css/e/ew6244cld.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="anjz4wblu"/><path class="ckjngkb9y"/><path class="h1s_gcp7j"/><path class="pdfwv1kwf"/><path class="jcdf00wpk"/><path class="ew6244cld"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:theta-theta-outline"} {...others} />);
}

export default Component;
