import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xeub5t_uk.css';
import '../../css/y/ybnruy7ha.css';
import '../../css/d/dxxh5lj9s.css';
import '../../css/w/wutkvt6xz.css';
import '../../css/b/bagpwkvlp.css';
import '../../css/a/a8id1sqho.css';
import '../../css/y/yte-lkb5w.css';
import '../../css/b/bhie0-5ue.css';
import '../../css/l/lyzt_jbkx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k xeub5t_uk"/><path class="wm-a ybnruy7ha"/><path class="dxxh5lj9s wm-k"/><path class="wm-k wutkvt6xz"/><path class="bagpwkvlp wm-a"/><path class="a8id1sqho wm-shadow"/><path class="wm-shine yte-lkb5w"/><path class="bhie0-5ue wm-shine"/><path class="lyzt_jbkx wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:calendar-cog"} {...others} />);
}

export default Component;
