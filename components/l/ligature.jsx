import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/o/o-7tpactt.css';
import '../../css/k/kcea_7bih.css';
import '../../css/o/o9pj5ac9c.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="o-7tpactt"/><path class="kcea_7bih"/><path class="o9pj5ac9c"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ligature"} {...others} />);
}

export default Component;
