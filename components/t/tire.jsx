import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/q/q1m15dbht.css';
import '../../css/p/peiq2hfxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="m4l-9ybuj"/><circle class="q1m15dbht"/><circle class="peiq2hfxm"/><line x1="18.7" x2="20.31" y1="9.23" y2="8.56"/><line x1="18.7" x2="20.31" y1="14.77" y2="15.44"/><line x1="14.77" x2="15.44" y1="18.7" y2="20.31"/><line x1="9.23" x2="8.56" y1="18.7" y2="20.31"/><line x1="5.3" x2="3.69" y1="14.77" y2="15.44"/><line x1="5.3" x2="3.69" y1="9.23" y2="8.56"/><line x1="9.23" x2="8.56" y1="5.3" y2="3.69"/><line x1="14.77" x2="15.44" y1="5.3" y2="3.69"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tire"} {...others} />);
}

export default Component;
