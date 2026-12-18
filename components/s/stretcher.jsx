import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ivt6-ilbn.css';
import '../../css/d/dmc53juxy.css';
import '../../css/c/c404t1u9v.css';
import '../../css/k/kcega6bek.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ivt6-ilbn"/><line x1="7" x2="16.75" y1="11" y2="17.75"/><line x1="17" x2="7.25" y1="11" y2="17.75"/><circle class="dmc53juxy"/><circle class="c404t1u9v"/><path class="kcega6bek"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:stretcher"} {...others} />);
}

export default Component;
