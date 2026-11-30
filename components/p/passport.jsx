import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lue-90bvu.css';
import '../../css/k/kybv6g2gj.css';
import '../../css/l/lzw_4r7lu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lue-90bvu"/><path class="kybv6g2gj"/><path class="lzw_4r7lu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:passport"} {...others} />);
}

export default Component;
