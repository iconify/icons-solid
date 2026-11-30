import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n8yso3bsn.css';
import '../../css/m/m5ysb-bjn.css';
import '../../css/u/ug6f3ibsj.css';
import '../../css/m/m7axm89-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n8yso3bsn"/><path class="m5ysb-bjn"/><path class="ug6f3ibsj"/><path class="m7axm89-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:spool-duotone"} {...others} />);
}

export default Component;
