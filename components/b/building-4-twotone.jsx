import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/s/skomw9bge.css';
import '../../css/t/tcqgdgb9w.css';
import '../../css/h/hr-63-0lx.css';
import '../../css/f/frjyw6z_l.css';
import '../../css/r/r1e7dcc6n.css';
import '../../css/b/bzwo2t38x.css';
import '../../css/m/mkperd_df.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="skomw9bge"/><path class="tcqgdgb9w"/><path class="hr-63-0lx"/><path class="frjyw6z_l"/><path class="r1e7dcc6n"/><path class="bzwo2t38x"/><path class="mkperd_df"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:building-4-twotone"} {...others} />);
}

export default Component;
