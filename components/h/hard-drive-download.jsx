import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b2cevfqth.css';
import '../../css/v/voa6stfmy.css';
import '../../css/k/ks3f8lpwv.css';
import '../../css/q/q15wggb4k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="b2cevfqth"/><path class="voa6stfmy"/><path class="ks3f8lpwv"/><path class="q15wggb4k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hard-drive-download"} {...others} />);
}

export default Component;
