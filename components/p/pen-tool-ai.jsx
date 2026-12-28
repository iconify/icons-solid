import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/bwdngs43q.css';
import '../../css/m/mas6-pbog.css';
import '../../css/k/ka8k-dy1e.css';
import '../../css/p/ppwyb5sxf.css';
import '../../css/q/qikj1inwv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="bwdngs43q"/><path class="mas6-pbog"/><path class="ka8k-dy1e"/><path class="ppwyb5sxf"/><path class="qikj1inwv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:pen-tool-ai"} {...others} />);
}

export default Component;
