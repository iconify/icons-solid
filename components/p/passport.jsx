import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zv8znbbmz.css';
import '../../css/y/ygmnmoa4h.css';
import '../../css/c/c0pid4k4j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zv8znbbmz"/><path class="ygmnmoa4h"/><path class="c0pid4k4j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:passport"} {...others} />);
}

export default Component;
