import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tfpsmkvne.css';
import '../../css/m/mdd9rz7mo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tfpsmkvne"/><circle class="mdd9rz7mo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:weight"} {...others} />);
}

export default Component;
