import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w7665acpo.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mly9m2b5f.css';
import '../../css/w/wcp4955bx.css';
import '../../css/c/chg_2-b8m.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="secondary w7665acpo"/><g class="dt0cm9dhy primary"><path class="mly9m2b5f"/><path class="wcp4955bx"/><path class="chg_2-b8m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:voice-translate-duo"} {...others} />);
}

export default Component;
