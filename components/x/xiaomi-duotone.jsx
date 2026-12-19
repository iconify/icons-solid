import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/l/lnk-hdbdc.css';
import '../../css/j/jf9gghqpd.css';
import '../../css/m/mceunizds.css';
import '../../css/g/gvf25nbww.css';
import '../../css/v/v_gx5cbic.css';
import '../../css/s/se7wf2whu.css';
import '../../css/e/e-ycsdbhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="lnk-hdbdc"/><path class="jf9gghqpd"/><path class="mceunizds"/></g><path class="gvf25nbww"/><path class="v_gx5cbic"/><path class="se7wf2whu"/><path class="e-ycsdbhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:xiaomi-duotone"} {...others} />);
}

export default Component;
