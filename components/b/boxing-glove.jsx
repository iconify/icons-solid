import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sujdymbki.css';
import '../../css/n/nhybhbc9j.css';
import '../../css/b/byw_anbuo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sujdymbki"/><path class="nhybhbc9j"/><path class="byw_anbuo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:boxing-glove"} {...others} />);
}

export default Component;
