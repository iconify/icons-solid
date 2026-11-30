import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ybgsr3ihr.css';
import '../../css/r/r3af1abja.css';
import '../../css/p/p1_5fyf8a.css';
import '../../css/w/wln5v2lqx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ybgsr3ihr"/><path class="r3af1abja"/><path class="p1_5fyf8a"/><path class="wln5v2lqx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:align-vertical-space-between"} {...others} />);
}

export default Component;
