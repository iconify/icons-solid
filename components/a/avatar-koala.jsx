import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/w/w0fua1bih.css';
import '../../css/k/kn21p-bsc.css';
import '../../css/e/egm3lvblj.css';
import '../../css/u/uc_h4ektj.css';
import '../../css/m/m901jxg9s.css';
import '../../css/y/y64zqrxgb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="w0fua1bih"/><path class="kn21p-bsc"/><path class="egm3lvblj wm-shine"/><path class="uc_h4ektj wm-k"/><path class="m901jxg9s wm-a"/><path class="wm-deco y64zqrxgb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:avatar-koala"} {...others} />);
}

export default Component;
