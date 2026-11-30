import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hc4c1dbcn.css';
import '../../css/b/boc-fqb5a.css';
import '../../css/o/oujvi_bbo.css';
import '../../css/u/uzbb7yy_e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="hc4c1dbcn"/><path class="hc4c1dbcn"/><path class="boc-fqb5a"/><path class="oujvi_bbo"/><path class="uzbb7yy_e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:citrus-duotone"} {...others} />);
}

export default Component;
