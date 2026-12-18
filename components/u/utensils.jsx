import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/p/pymohmbqh.css';
import '../../css/y/y1th_79pt.css';
import '../../css/b/bpk42ubyu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="pymohmbqh"/><path class="y1th_79pt"/><path class="bpk42ubyu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:utensils"} {...others} />);
}

export default Component;
