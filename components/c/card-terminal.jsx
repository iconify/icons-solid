import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mseuoac8y.css';
import '../../css/q/qltculb6n.css';
import '../../css/r/rw7f0tb2o.css';
import '../../css/l/lpzos_bpj.css';
import '../../css/a/a0qqsy89r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mseuoac8y"/><path class="qltculb6n"/><path class="rw7f0tb2o"/><path class="lpzos_bpj"/><path class="a0qqsy89r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:card-terminal"} {...others} />);
}

export default Component;
