import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lylojebqt.css';
import '../../css/a/amj8xzb4z.css';
import '../../css/z/zwhn101zh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lylojebqt"/><path class="amj8xzb4z"/><path class="zwhn101zh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:crop-ai"} {...others} />);
}

export default Component;
