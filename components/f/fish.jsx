import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/zzh5-obrp.css';
import '../../css/m/my7h87uae.css';
import '../../css/c/ce-qa6ptl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="zzh5-obrp"/><path class="my7h87uae"/><path class="ce-qa6ptl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:fish"} {...others} />);
}

export default Component;
