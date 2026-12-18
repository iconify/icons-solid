import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/d/d_hv-0ttw.css';
import '../../css/j/j3p3hrb7d.css';
import '../../css/h/h-umd_g3d.css';
import '../../css/i/ieoj_7b2h.css';
import '../../css/y/yyzon8b4c.css';
import '../../css/i/inbhcbbqm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="d_hv-0ttw"/><path class="j3p3hrb7d"/><path class="h-umd_g3d"/><path class="ieoj_7b2h"/><path class="yyzon8b4c"/><path class="inbhcbbqm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:washing-machine"} {...others} />);
}

export default Component;
