import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g77y3wbps.css';
import '../../css/z/zc3p76bic.css';
import '../../css/h/he4extd7j.css';
import '../../css/x/xsyy2mbco.css';
import '../../css/t/tnmk610vr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="g77y3wbps"/><path class="zc3p76bic"/><path class="he4extd7j"/><path class="xsyy2mbco"/><path class="tnmk610vr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-start-horizontal-filled"} {...others} />);
}

export default Component;
