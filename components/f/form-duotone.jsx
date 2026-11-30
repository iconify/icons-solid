import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/atdyumbrx.css';
import '../../css/t/temzuuq0c.css';
import '../../css/q/q80k6r44u.css';
import '../../css/p/p1__fcbjz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="atdyumbrx"/><path class="temzuuq0c"/><path class="q80k6r44u"/><path class="p1__fcbjz"/><path class="atdyumbrx"/><path class="temzuuq0c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:form-duotone"} {...others} />);
}

export default Component;
