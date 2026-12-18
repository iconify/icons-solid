import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rqq464eso.css';
import '../../css/s/seobvyb4q.css';
import '../../css/l/lnu6ssr-l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rqq464eso"/><line x1="9" x2="15" y1="16" y2="16"/><circle class="seobvyb4q"/><circle class="lnu6ssr-l"/><line x1="5.5" x2="18" y1="10.5" y2="10.5"/><line x1="11.5" x2="11.5" y1="6" y2="10.5"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:car"} {...others} />);
}

export default Component;
