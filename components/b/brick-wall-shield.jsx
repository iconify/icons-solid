import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ynvjiyblv.css';
import '../../css/i/is6_vcctw.css';
import '../../css/x/x1ds96cbs.css';
import '../../css/k/kagz1gbij.css';
import '../../css/d/dvt7o1bcw.css';
import '../../css/b/b3la0o58o.css';
import '../../css/o/oxf74fbmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ynvjiyblv"/><path class="is6_vcctw"/><path class="x1ds96cbs"/><path class="kagz1gbij"/><path class="dvt7o1bcw"/><path class="b3la0o58o"/><path class="oxf74fbmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:brick-wall-shield"} {...others} />);
}

export default Component;
