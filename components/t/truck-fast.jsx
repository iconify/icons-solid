import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b6hqk-bcy.css';
import '../../css/k/kz43o5b3y.css';
import '../../css/k/kr2dpl6qb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="b6hqk-bcy"/><circle class="kz43o5b3y"/><circle class="kr2dpl6qb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:truck-fast"} {...others} />);
}

export default Component;
