import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z3n3tzpcp.css';
import '../../css/n/nr7a3xb2b.css';
import '../../css/j/jb_kk2byh.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z3n3tzpcp"/><path class="nr7a3xb2b"/><path class="jb_kk2byh"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:leaf-ai"} {...others} />);
}

export default Component;
