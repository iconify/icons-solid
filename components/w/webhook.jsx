import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zcf-pmb3e.css';
import '../../css/r/ry-20dbxo.css';
import '../../css/l/lugenubrx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zcf-pmb3e"/><path class="ry-20dbxo"/><path class="lugenubrx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:webhook"} {...others} />);
}

export default Component;
