import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/r/rxahh8bec.css';
import '../../css/t/t8e4l8bxv.css';
import '../../css/q/q0oeimbof.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="rxahh8bec"/><path class="t8e4l8bxv"/><path class="q0oeimbof"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:doghouse"} {...others} />);
}

export default Component;
