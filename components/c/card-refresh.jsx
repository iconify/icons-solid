import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ia_i50bof.css';
import '../../css/a/ay7ee8lzq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ia_i50bof"/><path class="ay7ee8lzq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:card-refresh"} {...others} />);
}

export default Component;
