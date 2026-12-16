import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/n/nh5-ytbod.css';
import '../../css/h/hov3mmxsa.css';
import '../../css/t/tqd1d4b6v.css';
import '../../css/v/v6f5w-bjb.css';
import '../../css/h/h5gqc_but.css';
import '../../css/y/yb88z3rhp.css';
import '../../css/e/elsr1xbah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="nh5-ytbod"/><path class="hov3mmxsa"/><path class="tqd1d4b6v wm-shine"/><path class="v6f5w-bjb wm-k"/><path class="h5gqc_but wm-a"/><path class="yb88z3rhp"/><path class="elsr1xbah"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:heart-balloon"} {...others} />);
}

export default Component;
