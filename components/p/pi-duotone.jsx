import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ue-1wvn4s.css';
import '../../css/y/yfeoliwer.css';
import '../../css/p/ptgce4b2u.css';
import '../../css/j/jyu57bibx.css';
import '../../css/d/d-hizkyos.css';
import '../../css/k/k9t1wbbrs.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ue-1wvn4s"/><path class="yfeoliwer"/><path class="ptgce4b2u"/><path class="jyu57bibx"/><path class="d-hizkyos"/><path class="k9t1wbbrs"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:pi-duotone"} {...others} />);
}

export default Component;
