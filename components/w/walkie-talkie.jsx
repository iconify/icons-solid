import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/ebr44jbob.css';
import '../../css/k/kojq65bty.css';
import '../../css/h/hd92l9-_v.css';
import '../../css/i/imlzuyb1o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ebr44jbob"/><path class="kojq65bty"/><path class="hd92l9-_v"/><path class="imlzuyb1o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:walkie-talkie"} {...others} />);
}

export default Component;
