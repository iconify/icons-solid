import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zoth6diro.css';
import '../../css/a/adkyefb5j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zoth6diro"/><path class="adkyefb5j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:iteration-cw"} {...others} />);
}

export default Component;
