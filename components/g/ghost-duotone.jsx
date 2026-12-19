import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/zgib97-et.css';
import '../../css/c/c9298xbwj.css';
import '../../css/l/lhxwnpb9x.css';
import '../../css/n/nilr7ob3o.css';
import '../../css/c/cgl85xbjd.css';
import '../../css/p/p-e08gbst.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="zgib97-et"/><path class="c9298xbwj"/><path class="lhxwnpb9x"/></g><path class="nilr7ob3o"/><path class="cgl85xbjd"/><path class="p-e08gbst"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ghost-duotone"} {...others} />);
}

export default Component;
