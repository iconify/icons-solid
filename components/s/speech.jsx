import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/yn-9b1bfz.css';
import '../../css/g/gpiyrynph.css';
import '../../css/i/it019acgo.css';
import '../../css/t/t_axbdm5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="yn-9b1bfz"/><path class="gpiyrynph"/><path class="it019acgo"/><path class="t_axbdm5f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:speech"} {...others} />);
}

export default Component;
