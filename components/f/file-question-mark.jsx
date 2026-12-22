import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/z/ztu51jp7d.css';
import '../../css/i/idz-23jhg.css';
import '../../css/a/asmxvjbxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="ztu51jp7d"/><path class="idz-23jhg"/><path class="asmxvjbxy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:file-question-mark"} {...others} />);
}

export default Component;
