import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/k0cia74zj.css';
import '../../css/z/zrn0y8b9v.css';
import '../../css/y/y1lu8ymjt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="k0cia74zj"/><path class="zrn0y8b9v"/><path class="y1lu8ymjt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:printer-check"} {...others} />);
}

export default Component;
