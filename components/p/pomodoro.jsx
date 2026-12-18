import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cjrz7vb4c.css';
import '../../css/x/x1spcrbuj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cjrz7vb4c"/><line x1="12" x2="12" y1="3.5" y2="5.5"/><path class="x1spcrbuj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pomodoro"} {...others} />);
}

export default Component;
