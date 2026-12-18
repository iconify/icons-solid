import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/s41ygmbfn.css';
import '../../css/k/kfwqk-kfe.css';
import '../../css/f/fa4776znb.css';
import '../../css/m/mx7hcujqt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="s41ygmbfn"/><path class="kfwqk-kfe"/><path class="fa4776znb"/><path class="mx7hcujqt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:app-window-mac"} {...others} />);
}

export default Component;
