import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cw36_6mco.css';
import '../../css/u/ujw7okbkd.css';
import '../../css/x/xxqnyfbjp.css';
import '../../css/b/bt7p5zbzt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cw36_6mco"/><circle class="ujw7okbkd"/><circle class="xxqnyfbjp"/><circle class="bt7p5zbzt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chart-bubble"} {...others} />);
}

export default Component;
