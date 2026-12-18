import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sm54-4fci.css';
import '../../css/l/lkkz4pbvf.css';
import '../../css/d/d-bfem61t.css';
import '../../css/q/qvd_8bczq.css';
import '../../css/t/tkdl9cceh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="sm54-4fci"/><line x1="5.25" x2="9.25" y1="12" y2="12"/><line x1="14.75" x2="18.75" y1="12" y2="12"/><line x1="5.25" x2="5.25" y1="9.5" y2="14.5"/><line x1="18.75" x2="18.75" y1="9.5" y2="14.5"/><rect class="lkkz4pbvf"/><rect class="d-bfem61t"/><rect class="qvd_8bczq"/><rect class="tkdl9cceh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:space-station"} {...others} />);
}

export default Component;
