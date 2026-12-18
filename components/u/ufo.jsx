import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k3-higoqu.css';
import '../../css/b/bgkd0obdy.css';
import '../../css/g/gru9dnplp.css';
import '../../css/m/mvj9hxb9h.css';
import '../../css/h/h4wv30brt.css';
import '../../css/x/x0yyesb0a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k3-higoqu"/><path class="bgkd0obdy"/><circle class="gru9dnplp"/><circle class="mvj9hxb9h"/><circle class="h4wv30brt"/><path class="x0yyesb0a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ufo"} {...others} />);
}

export default Component;
