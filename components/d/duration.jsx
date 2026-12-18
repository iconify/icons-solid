import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/lk48-olyu.css';
import '../../css/d/d-stlkbyz.css';
import '../../css/b/bbiaprpwj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="lk48-olyu"/><path class="d-stlkbyz"/><line x1="3.5" x2="3.5" y1="16.5" y2="20.5"/><line x1="20.5" x2="20.5" y1="16.5" y2="20.5"/><line x1="6" x2="18" y1="18.5" y2="18.5"/><path class="bbiaprpwj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:duration"} {...others} />);
}

export default Component;
