import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/z/zqwtcs8mp.css';
import '../../css/l/l03_nlb6f.css';
import '../../css/t/tnmkrxczu.css';
import '../../css/w/ww6_o_bgi.css';
import '../../css/z/zj2s9rb9q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="dlkt7j5jj"/><path class="zqwtcs8mp"/><path class="l03_nlb6f"/><path class="tnmkrxczu"/><path class="ww6_o_bgi"/><path class="zj2s9rb9q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lifebuoy"} {...others} />);
}

export default Component;
