import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k8e_se8lx.css';
import '../../css/x/x8d91sbgn.css';
import '../../css/d/dm5568b-g.css';
import '../../css/k/kagz1gbij.css';
import '../../css/d/dvt7o1bcw.css';
import '../../css/o/otnikvb4a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k8e_se8lx"/><path class="x8d91sbgn"/><path class="dm5568b-g"/><path class="kagz1gbij"/><path class="dvt7o1bcw"/><path class="otnikvb4a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:brick-wall-fire"} {...others} />);
}

export default Component;
