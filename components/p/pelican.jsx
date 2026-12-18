import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cv4lcxlzo.css';
import '../../css/u/uu5t1bcui.css';
import '../../css/h/hyig7huip.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cv4lcxlzo"/><path class="uu5t1bcui"/><circle class="hyig7huip"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pelican"} {...others} />);
}

export default Component;
