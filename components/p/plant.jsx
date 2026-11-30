import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/t/tr-llxb7d.css';
import '../../css/s/s754_e28e.css';
import '../../css/m/my3isbcss.css';
import '../../css/k/k_rzksp5v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="tr-llxb7d"/><path class="s754_e28e"/><path class="my3isbcss"/><path class="k_rzksp5v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:plant"} {...others} />);
}

export default Component;
