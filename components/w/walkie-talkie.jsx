import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/t/txhwbbcmu.css';
import '../../css/p/p-3aiqf0j.css';
import '../../css/p/prd-mizgo.css';
import '../../css/i/ixncxsbyi.css';
import '../../css/l/lh_gyabxg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="txhwbbcmu wm-shadow"/><path class="p-3aiqf0j"/><path class="prd-mizgo"/><path class="ixncxsbyi"/><path class="lh_gyabxg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:walkie-talkie"} {...others} />);
}

export default Component;
