import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/v/vszmqcc3y.css';
import '../../css/a/a65qvbc4e.css';
import '../../css/f/f78ucehdl.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="vszmqcc3y"/><path class="a65qvbc4e"/><path class="f78ucehdl"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:layout-template-ai"} {...others} />);
}

export default Component;
