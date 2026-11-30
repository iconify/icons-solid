import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/z6pxigb5w.css';
import '../../css/o/o77lwobzh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="z6pxigb5w"/><path class="o77lwobzh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:subscript"} {...others} />);
}

export default Component;
