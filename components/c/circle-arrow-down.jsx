import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/ebj_btb5f.css';
import '../../css/i/ihxu_josj.css';
import '../../css/d/didw5lb5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ebj_btb5f"/><path class="ihxu_josj"/><path class="didw5lb5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:circle-arrow-down"} {...others} />);
}

export default Component;
