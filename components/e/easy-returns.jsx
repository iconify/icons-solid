import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zn5kni54f.css';
import '../../css/h/h6eu51ztw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zn5kni54f"/><path class="h6eu51ztw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:easy-returns"} {...others} />);
}

export default Component;
