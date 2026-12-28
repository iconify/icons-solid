import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/m/m-2tsxb2u.css';
import '../../css/d/d596m6b7z.css';
import '../../css/a/a-wa267lc.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="m-2tsxb2u"/><path class="d596m6b7z"/><path class="a-wa267lc"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:download-ai"} {...others} />);
}

export default Component;
