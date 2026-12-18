import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/i/i3zsg4b2h.css';
import '../../css/k/kwqic43xc.css';
import '../../css/k/k5u6dkc9t.css';
import '../../css/d/dt6er1bbs.css';
import '../../css/g/g0h-sb68i.css';
import '../../css/x/xpdcf403j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="i3zsg4b2h"/><path class="kwqic43xc"/><path class="k5u6dkc9t"/><path class="dt6er1bbs"/><path class="g0h-sb68i"/><path class="xpdcf403j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ranking"} {...others} />);
}

export default Component;
