import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nuk6sbyso.css';
import '../../css/a/atdyumbrx.css';
import '../../css/q/qbb3wlbsp.css';
import '../../css/t/temzuuq0c.css';
import '../../css/q/q80k6r44u.css';
import '../../css/p/p1__fcbjz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nuk6sbyso"/><path class="atdyumbrx"/><path class="qbb3wlbsp"/><path class="temzuuq0c"/><path class="q80k6r44u"/><path class="p1__fcbjz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:form-filled"} {...others} />);
}

export default Component;
