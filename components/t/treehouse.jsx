import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/almid5aww.css';
import '../../css/j/j8on8ybdy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="almid5aww"/><line x1="3.5" x2="20.5" y1="14.5" y2="14.5"/><path class="j8on8ybdy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:treehouse"} {...others} />);
}

export default Component;
