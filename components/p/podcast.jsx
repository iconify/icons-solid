import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/t9-ksmb6a.css';
import '../../css/n/nqqo91bgk.css';
import '../../css/s/s820dv_hr.css';
import '../../css/j/jp880vppy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="t9-ksmb6a"/><path class="nqqo91bgk"/><path class="s820dv_hr"/><path class="jp880vppy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:podcast"} {...others} />);
}

export default Component;
