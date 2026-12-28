import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/q/qkvl2m3lf.css';
import '../../css/k/kv4pzvbhh.css';
import '../../css/x/x1f58ab9q.css';
import '../../css/p/psiyw_36o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="qkvl2m3lf"/><path class="kv4pzvbhh"/><path class="x1f58ab9q"/><path class="psiyw_36o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:replace-all"} {...others} />);
}

export default Component;
