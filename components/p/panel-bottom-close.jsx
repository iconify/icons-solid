import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wugtiwm7n.css';
import '../../css/n/n9h5_9byn.css';
import '../../css/r/r9m5pabcn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="wugtiwm7n"/><path class="n9h5_9byn"/><path class="r9m5pabcn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:panel-bottom-close"} {...others} />);
}

export default Component;
