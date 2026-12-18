import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/yb7z7ch_i.css';
import '../../css/r/r2uo44big.css';
import '../../css/g/gu6k0o97j.css';
import '../../css/r/r_kvwq33k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="yb7z7ch_i"/><path class="r2uo44big"/><path class="gu6k0o97j"/><path class="r_kvwq33k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hard-drive-download"} {...others} />);
}

export default Component;
