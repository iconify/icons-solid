import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zyhziqbup.css';
import '../../css/y/y1it89bvi.css';
import '../../css/k/k9ortht5z.css';
import '../../css/c/cemd16zhx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="zyhziqbup"/><path class="y1it89bvi"/><path class="k9ortht5z"/><path class="cemd16zhx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:okb-okb-bold"} {...others} />);
}

export default Component;
