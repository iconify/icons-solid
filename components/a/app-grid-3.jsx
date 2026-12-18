import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/btq535gme.css';
import '../../css/m/ms27-cj_q.css';
import '../../css/y/ym_w87bpx.css';
import '../../css/c/cjvv--xlt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="btq535gme"/><path class="ms27-cj_q"/><path class="ym_w87bpx"/><path class="cjvv--xlt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:app-grid-3"} {...others} />);
}

export default Component;
