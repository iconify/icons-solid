import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u7xkuikhc.css';
import '../../css/y/yvf8r34qc.css';
import '../../css/i/ig2rb-biw.css';
import '../../css/m/mrzdbhb5c.css';
import '../../css/w/w0fgute0l.css';
import '../../css/e/eaa22g_uu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u7xkuikhc"/><path class="yvf8r34qc"/><path class="ig2rb-biw"/><path class="mrzdbhb5c"/><path class="w0fgute0l"/><path class="eaa22g_uu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:piano"} {...others} />);
}

export default Component;
