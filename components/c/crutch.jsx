import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/lhejsikkn.css';
import '../../css/f/f2vp59bue.css';
import '../../css/k/kcoqiirkd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="lhejsikkn"/><path class="f2vp59bue"/><path class="kcoqiirkd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:crutch"} {...others} />);
}

export default Component;
