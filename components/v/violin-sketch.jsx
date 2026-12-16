import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/b/bsi4flb2h.css';
import '../../css/k/kavxrccrd.css';
import '../../css/a/a8vhm6b5y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="bsi4flb2h wm-a"/><path class="kavxrccrd wm-k"/><path class="a8vhm6b5y wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:violin-sketch"} {...others} />);
}

export default Component;
