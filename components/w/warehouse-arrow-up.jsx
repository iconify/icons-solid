import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/s/sxxg-kbqj.css';
import '../../css/a/ayv95rbwz.css';
import '../../css/n/n908lcbls.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="sxxg-kbqj"/><path class="ayv95rbwz"/><path class="n908lcbls"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"lucide:warehouse-arrow-up"} {...others} />);
}

export default Component;
