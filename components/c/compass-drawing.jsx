import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zjp15bc5j.css';
import '../../css/n/nd3te6bbj.css';
import '../../css/g/gu4hgnbxw.css';
import '../../css/s/sn3ni1bzz.css';
import '../../css/j/j4_cfnb-t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zjp15bc5j"/><path class="nd3te6bbj"/><path class="gu4hgnbxw"/><path class="sn3ni1bzz"/><path class="j4_cfnb-t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:compass-drawing"} {...others} />);
}

export default Component;
