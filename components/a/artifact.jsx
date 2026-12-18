import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lswkt8bim.css';
import '../../css/y/yqh1gkbst.css';
import '../../css/j/jnnvzoluj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="lswkt8bim"/><path class="yqh1gkbst"/><line x1="12" x2="12" y1="9" y2="14.5"/><path class="jnnvzoluj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:artifact"} {...others} />);
}

export default Component;
