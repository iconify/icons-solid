import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l436t-0ob.css';
import '../../css/x/x7qi4p8io.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path transform="matrix(1 0 0 -1 0 24)" class="l436t-0ob"/><path class="x7qi4p8io"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:spade"} {...others} />);
}

export default Component;
