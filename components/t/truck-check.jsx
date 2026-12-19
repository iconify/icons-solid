import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a_nc1acfs.css';
import '../../css/k/kz43o5b3y.css';
import '../../css/k/kr2dpl6qb.css';
import '../../css/a/a144bqb_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a_nc1acfs"/><circle class="kz43o5b3y"/><circle class="kr2dpl6qb"/><path class="a144bqb_p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"siunta:truck-check"} {...others} />);
}

export default Component;
