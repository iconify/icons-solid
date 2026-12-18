import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/aspygrw8n.css';
import '../../css/w/wj_13fplx.css';
import '../../css/h/h12f4ccaw.css';
import '../../css/l/lguvu2t0t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="aspygrw8n"/><path class="wj_13fplx"/><path class="h12f4ccaw"/><path class="lguvu2t0t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:swap-horizontal"} {...others} />);
}

export default Component;
