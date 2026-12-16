import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bj89-etmm.css';
import '../../css/h/hv2xabn4x.css';
import '../../css/z/z96z3piry.css';
import '../../css/c/c-ryb9b-g.css';
import '../../css/k/kz-m45b2b.css';
import '../../css/x/xjpa1bc6m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="bj89-etmm wm-k"/><path class="hv2xabn4x wm-k"/><path class="wm-k z96z3piry"/><path class="c-ryb9b-g wm-a"/><path class="kz-m45b2b wm-a"/><path class="wm-a xjpa1bc6m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:trending-up-down"} {...others} />);
}

export default Component;
