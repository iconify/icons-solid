import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/k/kpp75bb-f.css';
import '../../css/b/bbyto-bgd.css';
import '../../css/t/tk6h4nisp.css';
import '../../css/s/spkgdvb8e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="kpp75bb-f"/><path class="bbyto-bgd"/><path class="tk6h4nisp"/><path class="spkgdvb8e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hierarchy-bulk"} {...others} />);
}

export default Component;
