import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o8es4acng.css';
import '../../css/a/an-gm5b8o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="o8es4acng"/><line x1="10.75" x2="13.25" y1="17.25" y2="17.25"/><path class="an-gm5b8o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vibrate"} {...others} />);
}

export default Component;
