import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ucs7_ohzj.css';
import '../../css/n/nhkmb1xwr.css';
import '../../css/g/g5fcbqbnu.css';
import '../../css/d/d8gak3o_m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ucs7_ohzj"/><path class="nhkmb1xwr"/><path class="g5fcbqbnu"/><path class="d8gak3o_m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:clock-arrow-right"} {...others} />);
}

export default Component;
