import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zs9ydhbuv.css';
import '../../css/z/zgz4lhbev.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zs9ydhbuv"/><path class="zgz4lhbev"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"vadivam:square-arrow-left-enter"} {...others} />);
}

export default Component;
