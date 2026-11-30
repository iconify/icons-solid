import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/je7n-6izo.css';
import '../../css/u/ueliupbxy.css';
import '../../css/t/tlxkr7b5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="je7n-6izo"/><path class="ueliupbxy"/><path class="tlxkr7b5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:milk"} {...others} />);
}

export default Component;
