import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/f/fdpxz4bby.css';
import '../../css/m/mdut99bxr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="fdpxz4bby"/><path class="mdut99bxr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:square-arrow-right-exit"} {...others} />);
}

export default Component;
