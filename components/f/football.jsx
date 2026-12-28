import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jl8jcjbbf.css';
import '../../css/p/phny25bng.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jl8jcjbbf"/><path class="phny25bng"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:football"} {...others} />);
}

export default Component;
