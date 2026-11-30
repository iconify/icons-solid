import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/q/qhii6_b9u.css';
import '../../css/t/t6nhr2bnl.css';
import '../../css/l/le2pdwbjd.css';
import '../../css/l/l85ghebtd.css';
import '../../css/d/d3ofwzbid.css';
import '../../css/k/k-kwsetci.css';
import '../../css/i/i3bp07uhx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="qhii6_b9u"/><path class="t6nhr2bnl"/><path class="le2pdwbjd"/><path class="l85ghebtd"/><path class="d3ofwzbid"/><path class="k-kwsetci"/><path class="i3bp07uhx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:control-tower-duotone"} {...others} />);
}

export default Component;
