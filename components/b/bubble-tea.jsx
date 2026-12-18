import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zeqfxtt1a.css';
import '../../css/c/chkrrubnp.css';
import '../../css/p/p65xir0zv.css';
import '../../css/h/hslweee7e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zeqfxtt1a"/><line x1="12" x2="14.25" y1="6" y2="2.75"/><circle class="chkrrubnp"/><circle class="p65xir0zv"/><circle class="hslweee7e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bubble-tea"} {...others} />);
}

export default Component;
