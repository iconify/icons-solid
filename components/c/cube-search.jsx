import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/su-9xqn6e.css';
import '../../css/a/adm5quhcn.css';
import '../../css/h/h_hnep6eb.css';
import '../../css/p/py7pribrx.css';
import '../../css/t/t2i3gebcp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="su-9xqn6e"/><path class="adm5quhcn"/><path class="h_hnep6eb"/><path class="py7pribrx"/><path class="t2i3gebcp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cube-search"} {...others} />);
}

export default Component;
