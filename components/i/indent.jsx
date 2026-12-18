import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ybgsr3ihr.css';
import '../../css/x/xe-rle-_o.css';
import '../../css/u/us9mnwirh.css';
import '../../css/r/r3af1abja.css';
import '../../css/k/k1z4hocte.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ybgsr3ihr"/><path class="xe-rle-_o"/><path class="us9mnwirh"/><path class="r3af1abja"/><path class="k1z4hocte"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:indent"} {...others} />);
}

export default Component;
