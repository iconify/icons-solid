import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bp81tjbhg.css';
import '../../css/j/jt2hffkcr.css';
import '../../css/o/ova3qlp5y.css';
import '../../css/q/qk9wdhg8h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bp81tjbhg"/><circle class="jt2hffkcr"/><circle class="ova3qlp5y"/><path class="qk9wdhg8h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:gpu"} {...others} />);
}

export default Component;
