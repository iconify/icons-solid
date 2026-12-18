import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y3hasjvxz.css';
import '../../css/x/x10f06bta.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y3hasjvxz"/><path class="x10f06bta"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:lambda"} {...others} />);
}

export default Component;
