import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/ctlqqabod.css';
import '../../css/z/za_scqbct.css';
import '../../css/o/o-q19acws.css';
import '../../css/t/t_l-p1bke.css';
import '../../css/e/e52pkqdpb.css';
import '../../css/b/bbj_fcggl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ctlqqabod"/><path class="za_scqbct"/><path class="o-q19acws"/><path class="t_l-p1bke"/><path class="e52pkqdpb"/><path class="bbj_fcggl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:align-center-duotone"} {...others} />);
}

export default Component;
