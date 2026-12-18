import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/u/uv805d8oc.css';
import '../../css/d/deec9_byz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="uv805d8oc"/><path class="deec9_byz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:iron"} {...others} />);
}

export default Component;
