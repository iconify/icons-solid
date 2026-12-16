import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/lqpvt_bms.css';
import '../../css/v/va3vl09qb.css';
import '../../css/r/rnepf7v0s.css';
import '../../css/e/e_y-x4b9l.css';
import '../../css/y/y06ngx_of.css';
import '../../css/v/vb3kjacaw.css';
import '../../css/q/qt77oeqgx.css';
import '../../css/j/j9gp0cckn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="lqpvt_bms wm-deco"/><path class="va3vl09qb wm-deco"/><path class="rnepf7v0s wm-k"/><path class="e_y-x4b9l wm-a"/><circle class="wm-k y06ngx_of"/><circle class="vb3kjacaw wm-k"/><circle class="qt77oeqgx wm-k"/><circle class="j9gp0cckn wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:stroller-blueprint"} {...others} />);
}

export default Component;
