import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/amg-j_igh.css';
import '../../css/m/m4i7gdlws.css';
import '../../css/u/uo_8j4bww.css';
import '../../css/d/d7_idmhbt.css';
import '../../css/y/ytn63gonz.css';
import '../../css/o/o5bhkgbjf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="amg-j_igh"/><path class="m4i7gdlws"/><path class="uo_8j4bww"/><path class="d7_idmhbt"/><path class="ytn63gonz"/><path class="o5bhkgbjf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:undo-dot-duotone"} {...others} />);
}

export default Component;
