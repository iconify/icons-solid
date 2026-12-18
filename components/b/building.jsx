import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/o/opre7-39k.css';
import '../../css/x/xc-pvggcc.css';
import '../../css/a/a6l3dmb0l.css';
import '../../css/k/kpek21e6a.css';
import '../../css/q/q3az-3b5r.css';
import '../../css/j/j0kjb6nkb.css';
import '../../css/l/lizur8lov.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="opre7-39k"/><path class="xc-pvggcc"/><path class="a6l3dmb0l"/><path class="kpek21e6a"/><path class="q3az-3b5r"/><path class="j0kjb6nkb"/><path class="lizur8lov"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:building"} {...others} />);
}

export default Component;
