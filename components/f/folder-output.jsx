import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/fah7vib-a.css';
import '../../css/s/sq_p5y2ew.css';
import '../../css/z/ztrmuk6sa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="fah7vib-a"/><path class="sq_p5y2ew"/><path class="ztrmuk6sa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:folder-output"} {...others} />);
}

export default Component;
