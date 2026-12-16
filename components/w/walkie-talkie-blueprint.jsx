import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/c/ckujerk8b.css';
import '../../css/x/x62ugxbjx.css';
import '../../css/f/f22o3bcfn.css';
import '../../css/k/k0_nxpidl.css';
import '../../css/e/edrhn5b6n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="ckujerk8b wm-deco"/><path class="wm-deco x62ugxbjx"/><path class="f22o3bcfn wm-deco"/><path class="k0_nxpidl wm-k"/><path class="edrhn5b6n wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:walkie-talkie-blueprint"} {...others} />);
}

export default Component;
