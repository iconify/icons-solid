import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/b/b0glb9lan.css';
import '../../css/j/j6jyf4bjt.css';
import '../../css/m/malb4dbgy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="b0glb9lan"/><path class="j6jyf4bjt"/><path class="malb4dbgy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:square-pen"} {...others} />);
}

export default Component;
