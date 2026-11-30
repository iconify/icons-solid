import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zixlbgf4v.css';
import '../../css/c/c9fb0jbnx.css';
import '../../css/q/qphz4zb9j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="zixlbgf4v"/><path class="c9fb0jbnx"/><path class="qphz4zb9j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:wind"} {...others} />);
}

export default Component;
