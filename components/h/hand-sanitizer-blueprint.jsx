import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/t/tczfaysvi.css';
import '../../css/f/f22o3bcfn.css';
import '../../css/h/h0c00hbio.css';
import '../../css/d/djhn1qpjm.css';
import '../../css/d/d4gco-bsq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="tczfaysvi wm-deco"/><path class="f22o3bcfn wm-deco"/><path class="h0c00hbio wm-k"/><path class="djhn1qpjm wm-a"/><path class="d4gco-bsq wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:hand-sanitizer-blueprint"} {...others} />);
}

export default Component;
