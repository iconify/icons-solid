import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/r/rspdx9bhp.css';
import '../../css/b/b-ytv1bbt.css';
import '../../css/u/u0mgyj0sz.css';
import '../../css/h/hr0ti-2-z.css';
import '../../css/p/pw5boibxt.css';
import '../../css/z/z67ct_byf.css';
import '../../css/k/kw4lnubky.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="rspdx9bhp wm-k"/><path class="b-ytv1bbt"/><path class="u0mgyj0sz"/><path class="hr0ti-2-z wm-shine"/><path class="pw5boibxt wm-k"/><path class="wm-k z67ct_byf"/><path class="kw4lnubky wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:lasso"} {...others} />);
}

export default Component;
