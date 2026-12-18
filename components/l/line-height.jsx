import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/htjte-izn.css';
import '../../css/l/lejta_bla.css';
import '../../css/w/wjcyrvb5d.css';
import '../../css/c/cl80qpb5j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="htjte-izn"/><path class="lejta_bla"/><path class="wjcyrvb5d"/><path class="cl80qpb5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:line-height"} {...others} />);
}

export default Component;
